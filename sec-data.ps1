<#
  DATOS SEC PARA LA TERMINAL: insiders (formulario 4) y fondos (13F).

  Corre cada noche en GitHub Actions (PowerShell 7) y también en Windows
  PowerShell 5.1. Deja en data/ archivos chicos que la terminal solo lee:
    data/insiders/recent.json      compras y ventas grandes de los últimos 90 días
    data/insiders/t/<TICKER>.json  historial de 1 año por acción (marcas «I»)
    data/funds/funds.json          carteras 13F de los fondos seguidos
  Y guarda su propio estado (no se publica):
    data/insiders/days/*.json      operaciones por día (para no volver a bajarlas)
    data/funds/_state/*.json       desde cuándo tiene cada fondo cada acción
    data/funds/cusip-map.json      CUSIP -> ticker (OpenFIGI)

  La SEC exige identificarse: lee la variable SEC_USER_AGENT ("Nombre email").
  Ese dato solo se envía a la SEC (nunca a OpenFIGI ni a otro sitio).
#>
param(
  [string]$OutDir = "",
  [int]$MaxMinutes = 240,       # tiempo máximo de la corrida (GitHub corta a las 6 h)
  [int]$HistoryDays = 370,      # días de operaciones de insiders que se guardan
  [int]$RecentDays = 90,
  [int]$MaxInsiderDays = 0,     # 0 = sin tope (para pruebas: procesar solo N días)
  [switch]$SkipInsiders,
  [switch]$SkipFunds
)

$ErrorActionPreference = "Stop"
if (-not $OutDir) { $OutDir = Join-Path (Split-Path -Parent $PSScriptRoot) "data" }
$started = Get-Date
function Test-TimeLeft { ((Get-Date) - $started).TotalMinutes -lt $MaxMinutes }
# Los fondos usan como mucho el 60% del tiempo: el resto queda para los insiders.
function Test-FundTime { ((Get-Date) - $started).TotalMinutes -lt ($MaxMinutes * 0.6) }
function Write-Log([string]$msg) { Write-Host ("[{0:HH:mm:ss}] {1}" -f (Get-Date), $msg) }

[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
[Net.ServicePointManager]::DefaultConnectionLimit = 8
Add-Type -AssemblyName System.Net.Http

$UA = $env:SEC_USER_AGENT
if (-not $UA) { $UA = [Environment]::GetEnvironmentVariable("SEC_USER_AGENT", "User") }
if (-not $UA) { throw "Falta la variable SEC_USER_AGENT (nombre y email de contacto: la SEC la exige)." }

function New-HttpClient([string]$userAgent) {
  $h = New-Object System.Net.Http.HttpClientHandler
  $h.AutomaticDecompression = [System.Net.DecompressionMethods]::GZip -bor [System.Net.DecompressionMethods]::Deflate
  $c = New-Object System.Net.Http.HttpClient($h)
  $c.Timeout = [TimeSpan]::FromSeconds(180)
  if ($userAgent) { [void]$c.DefaultRequestHeaders.TryAddWithoutValidation("User-Agent", $userAgent) }
  return $c
}
$secHttp = New-HttpClient $UA                       # solo para sec.gov
$otherHttp = New-HttpClient "ChartingTerminal/1.0"  # OpenFIGI: sin datos personales
$script:lastSec = [DateTime]::MinValue
$script:secRequests = 0

# Pedido a la SEC: máximo ~8 por segundo (su límite es 10) y reintentos.
function Get-Sec([string]$url) {
  for ($try = 0; $try -lt 6; $try++) {
    $wait = 125 - ((Get-Date) - $script:lastSec).TotalMilliseconds
    if ($wait -gt 0) { Start-Sleep -Milliseconds ([int]$wait) }
    $script:lastSec = Get-Date
    $script:secRequests++
    try { $res = $secHttp.GetAsync($url).GetAwaiter().GetResult() }
    catch { Start-Sleep -Seconds (3 * ($try + 1)); continue }
    # Siempre se libera la respuesta: si no, la conexión queda tomada y el
    # proceso termina esperando una conexión libre para siempre.
    try {
      $code = [int]$res.StatusCode
      if ($code -eq 200) { return $res.Content.ReadAsStringAsync().GetAwaiter().GetResult() }
    } finally { $res.Dispose() }
    if ($code -eq 404) { return $null }
    if ($code -eq 403 -and $try -ge 2) { throw "La SEC rechazó el pedido (403). Revisá SEC_USER_AGENT: $url" }
    Start-Sleep -Seconds (10 * ($try + 1))
  }
  throw "La SEC no respondió tras varios intentos: $url"
}

# Lista JSON -> arreglo de objetos. En Windows PowerShell 5.1, "@($txt | ConvertFrom-Json)"
# devuelve UN elemento con toda la lista adentro; así funciona igual en 5.1 y en pwsh 7.
function ConvertFrom-JsonArray([string]$txt) {
  $parsed = ConvertFrom-Json -InputObject $txt
  $out = New-Object System.Collections.Generic.List[object]
  foreach ($x in $parsed) { $out.Add($x) }
  return ,$out.ToArray()
}

function Save-Json([string]$path, $obj) {
  $dir = Split-Path -Parent $path
  if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Force -Path $dir | Out-Null }
  $json = ConvertTo-Json -InputObject $obj -Depth 10 -Compress
  [IO.File]::WriteAllText($path, $json, (New-Object System.Text.UTF8Encoding($false)))
}
# Escribe solo si cambió (menos cambios en git y en Vercel).
function Save-JsonIfChanged([string]$path, $obj) {
  $json = ConvertTo-Json -InputObject $obj -Depth 10 -Compress
  if ((Test-Path $path) -and ([IO.File]::ReadAllText($path) -eq $json)) { return $false }
  $dir = Split-Path -Parent $path
  if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Force -Path $dir | Out-Null }
  [IO.File]::WriteAllText($path, $json, (New-Object System.Text.UTF8Encoding($false)))
  return $true
}
function Read-Json([string]$path) {
  if (-not (Test-Path $path)) { return $null }
  return ([IO.File]::ReadAllText($path) | ConvertFrom-Json)
}
function Get-Val($node) {
  if ($null -eq $node) { return "" }
  if ($node -is [string]) { return $node.Trim() }
  if ($node.value) { return ([string]$node.value).Trim() }
  return ([string]$node.InnerText).Trim()
}
function Test-Flag($node) { $s = (Get-Val $node).ToLower(); return ($s -eq "1" -or $s -eq "true") }
function ConvertTo-Num([string]$s) {
  $d = 0.0
  if ([double]::TryParse(($s -replace ",", ""), [Globalization.NumberStyles]::Float, [Globalization.CultureInfo]::InvariantCulture, [ref]$d)) { return $d }
  return 0.0
}

# ============================================================================
# INSIDERS (formulario 4)
# ============================================================================
$insDir = Join-Path $OutDir "insiders"
$daysDir = Join-Path $insDir "days"

function Read-Form4([string]$txt, [string]$acc, [string]$filed) {
  $rows = New-Object System.Collections.Generic.List[object]
  $m = [regex]::Match($txt, "<XML>\s*(.*?)\s*</XML>", "Singleline, IgnoreCase")
  if (-not $m.Success) { return $rows }
  try { $doc = [xml]$m.Groups[1].Value } catch { return $rows }
  $od = $doc.ownershipDocument
  if (-not $od) { return $rows }

  $sym = (Get-Val $od.issuer.issuerTradingSymbol).ToUpper()
  $sym = (($sym -split "[,;/\s]+") | Where-Object { $_ } | Select-Object -First 1)
  if (-not $sym) { return $rows }
  $sym = $sym -replace "[^A-Z0-9.\-]", ""
  if (-not $sym -or $sym -in @("NONE", "NA", "N", "NULL") -or $sym.Length -gt 7) { return $rows }

  $owners = @($od.reportingOwner)
  $owner = $owners[0]
  $rel = $owner.reportingOwnerRelationship
  $title = ""
  if (Test-Flag $rel.isOfficer) { $title = Get-Val $rel.officerTitle }
  if (-not $title -and (Test-Flag $rel.isDirector)) { $title = "Director" }
  if (-not $title -and (Test-Flag $rel.isTenPercentOwner)) { $title = "Accionista +10%" }
  if (-not $title) { $title = Get-Val $rel.otherText }
  $plan = Test-Flag $od.aff10b5One
  if (-not $plan -and $od.footnotes) { $plan = ([string]$od.footnotes.InnerText) -match "10b5-?1" }

  # Varias operaciones del mismo tipo en un formulario se juntan (precio promedio).
  $agg = @{}
  foreach ($t in @($od.nonDerivativeTable.nonDerivativeTransaction)) {
    if ($null -eq $t) { continue }
    $code = Get-Val $t.transactionCoding.transactionCode
    if ($code -ne "P" -and $code -ne "S") { continue }
    $sh = ConvertTo-Num (Get-Val $t.transactionAmounts.transactionShares)
    $px = ConvertTo-Num (Get-Val $t.transactionAmounts.transactionPricePerShare)
    if ($sh -le 0 -or $px -le 0) { continue }
    $date = (Get-Val $t.transactionDate)
    if ($date.Length -ge 10) { $date = $date.Substring(0, 10) } else { $date = $filed }
    if (-not $agg.ContainsKey($code)) { $agg[$code] = @{ sh = 0.0; val = 0.0; d = $date } }
    $a = $agg[$code]
    $a.sh += $sh
    $a.val += $sh * $px
    if ($date -gt $a.d) { $a.d = $date }
  }
  foreach ($code in $agg.Keys) {
    $a = $agg[$code]
    $rows.Add([ordered]@{
      s = $sym
      k = (Get-Val $od.issuer.issuerName)
      n = (Get-Val $owner.reportingOwnerId.rptOwnerName)
      t = $title
      o = $owners.Count
      d = $a.d
      c = $code
      sh = [math]::Round($a.sh)
      p = [math]::Round($a.val / $a.sh, 2)
      v = [math]::Round($a.val)
      pl = ($code -eq "S" -and $plan)
      f = $filed
      a = $acc
    })
  }
  return $rows
}

function Get-QuarterPath([datetime]$d) { return "{0}/QTR{1}" -f $d.Year, [math]::Ceiling($d.Month / 3) }

# Índices diarios publicados en cada trimestre (la SEC responde 403, no 404,
# a un archivo que todavía no existe: por eso se consulta la lista primero).
$quarterIndex = @{}
function Test-DayIndexExists([datetime]$day) {
  $q = Get-QuarterPath $day
  if (-not $quarterIndex.ContainsKey($q)) {
    $set = New-Object "System.Collections.Generic.HashSet[string]"
    $raw = Get-Sec "https://www.sec.gov/Archives/edgar/daily-index/$q/index.json"
    if ($raw) { foreach ($it in @(($raw | ConvertFrom-Json).directory.item)) { [void]$set.Add([string]$it.name) } }
    $quarterIndex[$q] = $set
  }
  return $quarterIndex[$q].Contains("form.{0}.idx" -f $day.ToString("yyyyMMdd"))
}

# Devuelve las filas del día, $null si no hay índice, o "partial" si se acabó el tiempo.
function Read-InsiderDay([datetime]$day) {
  if (-not (Test-DayIndexExists $day)) { return $null }
  $url = "https://www.sec.gov/Archives/edgar/daily-index/{0}/form.{1}.idx" -f (Get-QuarterPath $day), $day.ToString("yyyyMMdd")
  $idx = Get-Sec $url
  if ($null -eq $idx) { return $null }
  $paths = New-Object System.Collections.Generic.List[string]
  $seen = New-Object "System.Collections.Generic.HashSet[string]"
  foreach ($line in ($idx -split "`n")) {
    if ($line -match "^4\s{2,}.*?(edgar/data/\S+\.txt)\s*$") {
      if ($seen.Add($Matches[1])) { $paths.Add($Matches[1]) }
    }
  }
  $filed = $day.ToString("yyyy-MM-dd")
  $rows = New-Object System.Collections.Generic.List[object]
  $i = 0
  foreach ($p in $paths) {
    $i++
    if (-not (Test-TimeLeft)) { return "partial" }
    $txt = Get-Sec "https://www.sec.gov/Archives/$p"
    if ($null -eq $txt) { continue }
    $acc = [IO.Path]::GetFileNameWithoutExtension($p)
    foreach ($r in (Read-Form4 $txt $acc $filed)) { $rows.Add($r) }
    if ($i % 250 -eq 0) { Write-Log ("  {0}: {1}/{2} formularios" -f $filed, $i, $paths.Count) }
  }
  return @{ count = $paths.Count; rows = $rows }
}

function Update-Insiders {
  if (-not (Test-Path $daysDir)) { New-Item -ItemType Directory -Force -Path $daysDir | Out-Null }
  $today = (Get-Date).ToUniversalTime().Date
  $oldest = $today.AddDays(-$HistoryDays)
  $done = 0
  # Primero los días más nuevos; los viejos se completan en las noches siguientes.
  for ($d = $today; $d -ge $oldest; $d = $d.AddDays(-1)) {
    if ($d.DayOfWeek -eq [DayOfWeek]::Saturday -or $d.DayOfWeek -eq [DayOfWeek]::Sunday) { continue }
    $file = Join-Path $daysDir ($d.ToString("yyyy-MM-dd") + ".json")
    if (Test-Path $file) { continue }
    if (-not (Test-TimeLeft)) { Write-Log "Insiders: se acabó el tiempo; sigue la próxima noche"; break }
    if ($MaxInsiderDays -gt 0 -and $done -ge $MaxInsiderDays) { break }
    Write-Log ("Insiders: día {0:yyyy-MM-dd}" -f $d)
    $res = Read-InsiderDay $d
    if ($res -is [string]) { Write-Log "Insiders: día incompleto, se retoma la próxima noche"; break }
    if ($null -eq $res) {
      # Sin índice: feriado (si ya pasaron unos días) o todavía no publicado.
      if ($d -lt $today.AddDays(-4)) { Save-Json $file ([ordered]@{ date = $d.ToString("yyyy-MM-dd"); holiday = $true; rows = @() }) }
      continue
    }
    Save-Json $file ([ordered]@{ date = $d.ToString("yyyy-MM-dd"); forms = $res.count; rows = $res.rows })
    $done++
  }
  # Borra los días que ya salieron del historial.
  Get-ChildItem $daysDir -Filter "*.json" | Where-Object { $_.BaseName -lt $oldest.ToString("yyyy-MM-dd") } | Remove-Item -Force
  Build-InsiderOutputs
}

function Build-InsiderOutputs {
  $today = (Get-Date).ToUniversalTime().Date
  $recentFrom = $today.AddDays(-$RecentDays).ToString("yyyy-MM-dd")
  $histFrom = $today.AddDays(-365).ToString("yyyy-MM-dd")
  $all = New-Object System.Collections.Generic.List[object]
  $daysCovered = 0
  $newestDay = ""
  foreach ($f in (Get-ChildItem $daysDir -Filter "*.json" | Sort-Object Name)) {
    $j = Read-Json $f.FullName
    if (-not $j.holiday) { $daysCovered++; if ($f.BaseName -gt $newestDay) { $newestDay = $f.BaseName } }
    foreach ($r in @($j.rows)) { if ($r) { $all.Add($r) } }
  }
  # Un mismo formulario puede aparecer repetido (enmiendas en otro día): se deduplica.
  $uniq = @{}
  foreach ($r in $all) { $uniq["$($r.a)|$($r.c)"] = $r }
  $rows = @($uniq.Values | Sort-Object d -Descending)

  $buys = @($rows | Where-Object { $_.c -eq "P" -and $_.d -ge $recentFrom -and $_.v -ge 20000 })
  $sells = @($rows | Where-Object { $_.c -eq "S" -and $_.d -ge $recentFrom -and $_.v -ge 1000000 })
  Save-Json (Join-Path $insDir "recent.json") ([ordered]@{
    updated = (Get-Date).ToUniversalTime().ToString("yyyy-MM-ddTHH:mm:ssZ")
    newestDay = $newestDay
    daysCovered = $daysCovered
    recentDays = $RecentDays
    buys = $buys
    sells = $sells
  })

  # Historial por acción (para las marcas «I» y la pestaña del ticker).
  $tDir = Join-Path $insDir "t"
  if (-not (Test-Path $tDir)) { New-Item -ItemType Directory -Force -Path $tDir | Out-Null }
  $byTicker = @{}
  foreach ($r in $rows) {
    if ($r.d -lt $histFrom) { continue }
    if ($r.c -eq "S" -and $r.v -lt 20000) { continue }
    if (-not $byTicker.ContainsKey($r.s)) { $byTicker[$r.s] = New-Object System.Collections.Generic.List[object] }
    $byTicker[$r.s].Add($r)
  }
  $written = 0
  foreach ($sym in $byTicker.Keys) {
    $safe = $sym -replace "[^A-Z0-9.\-]", ""
    if (Save-JsonIfChanged (Join-Path $tDir "$safe.json") ([ordered]@{ s = $sym; rows = $byTicker[$sym].ToArray() })) { $written++ }
  }
  foreach ($f in (Get-ChildItem $tDir -Filter "*.json")) {
    if (-not $byTicker.ContainsKey($f.BaseName)) { Remove-Item $f.FullName -Force }
  }
  Write-Log ("Insiders: {0} días · {1} compras y {2} ventas grandes en {3} días · {4} acciones ({5} actualizadas)" -f $daysCovered, $buys.Count, $sells.Count, $RecentDays, $byTicker.Count, $written)
}

# ============================================================================
# FONDOS (13F)
# ============================================================================
$fundsDir = Join-Path $OutDir "funds"
$FUNDS = @(
  @{ id = "duquesne";   name = "Duquesne";          manager = "Stanley Druckenmiller"; cik = 1536411; top = 100 },
  @{ id = "berkshire";  name = "Berkshire Hathaway"; manager = "Warren Buffett";       cik = 1067983; top = 100 },
  @{ id = "appaloosa";  name = "Appaloosa";          manager = "David Tepper";         cik = 1656456; top = 100 },
  @{ id = "tci";        name = "TCI";                manager = "Chris Hohn";           cik = 1647251; top = 100 },
  @{ id = "pershing";   name = "Pershing Square";    manager = "Bill Ackman";          cik = 2026053; top = 100 },
  @{ id = "lonepine";   name = "Lone Pine";          manager = "Steve Mandel";         cik = 1061165; top = 100 },
  @{ id = "tiger";      name = "Tiger Global";       manager = "Chase Coleman";        cik = 1167483; top = 100 },
  @{ id = "coatue";     name = "Coatue";             manager = "Philippe Laffont";     cik = 1135730; top = 100 },
  @{ id = "citadel";    name = "Citadel";            manager = "Ken Griffin";          cik = 1423053; top = 50 },
  @{ id = "millennium"; name = "Millennium";         manager = "Israel Englander";     cik = 1273087; top = 50 },
  @{ id = "aqr";        name = "AQR";                manager = "Cliff Asness";         cik = 1167557; top = 50 },
  @{ id = "baupost";    name = "Baupost";            manager = "Seth Klarman";         cik = 1061768; top = 100 },
  @{ id = "viking";     name = "Viking Global";      manager = "Andreas Halvorsen";    cik = 1103804; top = 100 },
  @{ id = "deshaw";     name = "D. E. Shaw";         manager = "David Shaw";           cik = 1009207; top = 50 },
  @{ id = "elliott";    name = "Elliott";            manager = "Paul Singer";          cik = 1791786; top = 100 },
  @{ id = "altimeter";  name = "Altimeter";          manager = "Brad Gerstner";        cik = 1541617; top = 100 },
  @{ id = "d1";         name = "D1 Capital";         manager = "Dan Sundheim";         cik = 1747057; top = 100 },
  @{ id = "durable";    name = "Durable Capital";    manager = "Henry Ellenbogen";     cik = 1798849; top = 100 },
  @{ id = "himalaya";   name = "Himalaya Capital";   manager = "Li Lu";                cik = 1709323; top = 100 },
  @{ id = "thirdpoint"; name = "Third Point";        manager = "Dan Loeb";             cik = 1040273; top = 100 },
  @{ id = "whalerock";  name = "Whale Rock";         manager = "Alex Sacerdote";       cik = 1387322; top = 100 },
  @{ id = "soros";      name = "Soros Fund";         manager = "George Soros";         cik = 1029160; top = 100 }
)

function Get-13FFilings([int]$cik) {
  $raw = Get-Sec ("https://data.sec.gov/submissions/CIK{0:D10}.json" -f $cik)
  if ($null -eq $raw) { return $null }
  $j = $raw | ConvertFrom-Json
  $r = $j.filings.recent
  $list = New-Object System.Collections.Generic.List[object]
  for ($i = 0; $i -lt $r.form.Count; $i++) {
    if ($r.form[$i] -eq "13F-HR" -and $r.reportDate[$i]) {
      $list.Add([pscustomobject]@{ acc = $r.accessionNumber[$i]; period = $r.reportDate[$i]; filed = $r.filingDate[$i] })
    }
  }
  # Una presentación por trimestre (la más reciente).
  $byPeriod = @{}
  foreach ($f in $list) { if (-not $byPeriod.ContainsKey($f.period) -or $f.filed -gt $byPeriod[$f.period].filed) { $byPeriod[$f.period] = $f } }
  return @{ secName = $j.name; filings = @($byPeriod.Values | Sort-Object period -Descending) }
}

function Get-Tag([string]$block, [string]$tag) {
  $m = [regex]::Match($block, "<(?:\w+:)?$tag>\s*([^<]*)<")
  if ($m.Success) { return $m.Groups[1].Value.Trim() } else { return "" }
}

# Tabla de posiciones de una presentación 13F, agrupada por CUSIP.
$tableCache = @{}
function Get-InfoTable([int]$cik, [string]$acc) {
  $key = "$cik|$acc"
  if ($tableCache.ContainsKey($key)) { return $tableCache[$key] }
  $base = "https://www.sec.gov/Archives/edgar/data/{0}/{1}" -f $cik, ($acc -replace "-", "")
  $idxRaw = Get-Sec "$base/index.json"
  if ($null -eq $idxRaw) { return $null }
  $items = @(($idxRaw | ConvertFrom-Json).directory.item | Where-Object { $_.name -match "\.xml$" -and $_.name -notmatch "primary_doc" })
  if (-not $items.Count) { return $null }
  $pick = $items | Sort-Object { ConvertTo-Num ([string]$_.size) } -Descending | Select-Object -First 1
  $text = Get-Sec "$base/$($pick.name)"
  if ($null -eq $text) { return $null }
  $h = @{}
  $total = 0.0
  foreach ($m in [regex]::Matches($text, "<(?:\w+:)?infoTable>(.*?)</(?:\w+:)?infoTable>", "Singleline")) {
    $b = $m.Groups[1].Value
    $cusip = (Get-Tag $b "cusip").ToUpper()
    if (-not $cusip) { continue }
    $value = ConvertTo-Num (Get-Tag $b "value")
    $total += $value
    $pc = (Get-Tag $b "putCall").ToLower()
    $type = (Get-Tag $b "sshPrnamtType").ToUpper()
    if (-not $h.ContainsKey($cusip)) { $h[$cusip] = @{ name = (Get-Tag $b "nameOfIssuer"); sh = 0.0; v = 0.0; put = $false; call = $false } }
    $e = $h[$cusip]
    if ($pc -eq "put") { $e.put = $true }
    elseif ($pc -eq "call") { $e.call = $true }
    elseif ($type -ne "PRN") { $e.sh += ConvertTo-Num (Get-Tag $b "sshPrnamt"); $e.v += $value }
  }
  $res = @{ total = $total; rows = $h }
  $tableCache[$key] = $res
  return $res
}

# Posiciones largas (acciones) ordenadas por valor.
function Get-LongRanked($table) {
  return @($table.rows.GetEnumerator() | Where-Object { $_.Value.v -gt 0 } | Sort-Object { $_.Value.v } -Descending)
}

# --- CUSIP -> ticker con OpenFIGI (gratis, sin clave: 25 pedidos de 10 por minuto)
$cusipMapPath = Join-Path $fundsDir "cusip-map.json"
$cusipMap = @{}
function Read-CusipMap {
  $j = Read-Json $cusipMapPath
  if ($j) { foreach ($p in $j.PSObject.Properties) { $cusipMap[$p.Name] = $p.Value } }
}
# Los vacíos se vuelven a consultar de vez en cuando (pudo ser un error pasajero).
function Reset-EmptyCusips { foreach ($k in @($cusipMap.Keys)) { if (-not $cusipMap[$k]) { $cusipMap.Remove($k) } } }
function Resolve-Cusips([string[]]$cusips) {
  $todo = @($cusips | Where-Object { $_ -and -not $cusipMap.ContainsKey($_) } | Select-Object -Unique)
  if (-not $todo.Count) { return }
  Write-Log ("Fondos: buscando el ticker de {0} CUSIP en OpenFIGI" -f $todo.Count)
  for ($i = 0; $i -lt $todo.Count; $i += 10) {
    $batch = @($todo[$i..([math]::Min($i + 9, $todo.Count - 1))])
    # Los códigos que empiezan con letra son de empresas extranjeras (CINS).
    $body = ConvertTo-Json -InputObject @($batch | ForEach-Object { @{ idType = $(if ($_ -match '^[A-Z]') { "ID_CINS" } else { "ID_CUSIP" }); idValue = $_ } }) -Compress
    $ok = $false
    for ($try = 0; $try -lt 4 -and -not $ok; $try++) {
      $content = New-Object System.Net.Http.StringContent($body, [Text.Encoding]::UTF8, "application/json")
      try { $res = $otherHttp.PostAsync("https://api.openfigi.com/v3/mapping", $content).GetAwaiter().GetResult() } catch { Start-Sleep -Seconds 10; continue }
      $status = [int]$res.StatusCode
      $txt = if ($status -eq 200) { $res.Content.ReadAsStringAsync().GetAwaiter().GetResult() } else { $null }
      $res.Dispose()
      if ($status -eq 429) { Start-Sleep -Seconds 30; continue }
      if ($status -ne 200) { Start-Sleep -Seconds 5; continue }
      $arr = ConvertFrom-JsonArray $txt
      $failed = 0
      for ($k = 0; $k -lt $batch.Count; $k++) {
        $job = $arr[$k]
        if ($job -and $job.data) {
          $data = @($job.data)
          $pick = $data | Where-Object { $_.exchCode -eq "US" } | Select-Object -First 1
          if (-not $pick) { $pick = $data | Select-Object -First 1 }
          $cusipMap[$batch[$k]] = if ($pick -and $pick.ticker) { ([string]$pick.ticker).ToUpper() -replace "/", "." } else { "" }
        } elseif ($job -and ($job.warning -or $job.error)) {
          $cusipMap[$batch[$k]] = ""   # OpenFIGI no lo conoce o el código no es válido
        } else {
          $failed++                    # respuesta incompleta: se reintenta
        }
      }
      if ($failed) { Start-Sleep -Seconds 10; continue }
      $ok = $true
    }
    Start-Sleep -Milliseconds 3000
  }
  Save-Json $cusipMapPath $cusipMap
}

function Get-QuarterLabel([string]$period) { $d = [datetime]::ParseExact($period, "yyyy-MM-dd", $null); return "{0}T {1}" -f [math]::Ceiling($d.Month / 3), $d.Year }

function Update-Funds {
  Read-CusipMap
  if ((Get-Date).DayOfWeek -eq [DayOfWeek]::Sunday) { Reset-EmptyCusips }
  $prevOut = Read-Json (Join-Path $fundsDir "funds.json")
  $prevById = @{}
  if ($prevOut) { foreach ($f in @($prevOut.funds)) { $prevById[$f.id] = $f } }
  $results = New-Object System.Collections.Generic.List[object]
  $pending = New-Object System.Collections.Generic.List[object]

  foreach ($fund in $FUNDS) {
    if (-not (Test-FundTime)) { Write-Log "Fondos: se acabó el tiempo (sigue la próxima corrida)"; if ($prevById.ContainsKey($fund.id)) { $results.Add($prevById[$fund.id]) }; continue }
    try {
    $info = Get-13FFilings $fund.cik
    if (-not $info -or -not $info.filings.Count) { Write-Log "Fondos: sin 13F para $($fund.name) (CIK $($fund.cik))"; continue }
    $filings = $info.filings
    $latest = $filings[0]
    $statePath = Join-Path $fundsDir "_state/$($fund.id).json"
    $state = Read-Json $statePath
    $old = $prevById[$fund.id]
    if ($state -and $state.version -eq 3 -and $state.period -eq $latest.period -and $old) {
      $results.Add($old); continue   # sin presentación nueva: se reutiliza
    }
    Write-Log ("Fondos: {0} ({1}) · {2}" -f $fund.name, $info.secName, $latest.period)
    $cur = Get-InfoTable $fund.cik $latest.acc
    if (-not $cur) { Write-Log "  sin tabla de posiciones"; continue }
    $prev = $null
    if ($filings.Count -gt 1) { $prev = Get-InfoTable $fund.cik $filings[1].acc }
    if (-not $prev) { $prev = @{ total = 0; rows = @{} } }

    $ranked = Get-LongRanked $cur
    $top = @($ranked | Select-Object -First $fund.top)
    $longTotal = 0.0; foreach ($e in $ranked) { $longTotal += $e.Value.v }
    $refTotal = if ($cur.total -gt 0) { $cur.total } else { $longTotal }

    # Desde cuándo: se reutiliza lo guardado y solo se busca hacia atrás lo que falta.
    $since = @{}
    $unresolved = New-Object System.Collections.Generic.List[string]
    $stateSince = @{}
    if ($state -and $state.since) { foreach ($p in $state.since.PSObject.Properties) { $stateSince[$p.Name] = $p.Value } }
    $statePrevOk = ($state -and $filings.Count -gt 1 -and $state.period -eq $filings[1].period)
    foreach ($e in $top) {
      $c = $e.Key
      $heldPrev = $prev.rows.ContainsKey($c) -and $prev.rows[$c].v -gt 0
      if (-not $heldPrev) { $since[$c] = $latest.period }
      elseif ($statePrevOk -and $stateSince.ContainsKey($c)) { $since[$c] = $stateSince[$c] }
      else { $unresolved.Add($c); $since[$c] = $filings[1].period }
    }
    $maxBack = if ($cur.rows.Count -gt 2000) { 8 } else { 24 }
    $k = 2
    while ($unresolved.Count -and $k -lt $filings.Count -and $k -le $maxBack -and (Test-FundTime)) {
      $t = Get-InfoTable $fund.cik $filings[$k].acc
      if (-not $t) { break }
      foreach ($c in @($unresolved)) {
        if ($t.rows.ContainsKey($c) -and $t.rows[$c].v -gt 0) { $since[$c] = $filings[$k].period }
        else { [void]$unresolved.Remove($c) }
      }
      $k++
    }
    # Los que siguen sin resolver estaban desde antes de lo revisado: "o antes".
    foreach ($c in $unresolved) { $since[$c] = $since[$c] + "*" }
    $tableCache.Clear()

    $positions = New-Object System.Collections.Generic.List[object]
    $rank = 0
    foreach ($e in $top) {
      $rank++
      $c = $e.Key; $v = $e.Value
      $ch = "same"
      if (-not ($prev.rows.ContainsKey($c) -and $prev.rows[$c].v -gt 0)) { $ch = "new" }
      else {
        $ps = $prev.rows[$c].sh
        if ($ps -gt 0) { $ratio = $v.sh / $ps; if ($ratio -ge 1.1) { $ch = "add" } elseif ($ratio -le 0.9) { $ch = "red" } }
      }
      $flags = ""; if ($v.put) { $flags += "P" }; if ($v.call) { $flags += "C" }
      $positions.Add(@($c, $v.name, [math]::Round(100 * $v.v / $refTotal, 2), $rank, $since[$c], $ch, $flags, $c))
    }
    $sold = New-Object System.Collections.Generic.List[object]
    $prevTotal = if ($prev.total -gt 0) { $prev.total } else { 1 }
    foreach ($e in (@(Get-LongRanked $prev) | Select-Object -First $fund.top)) {
      $c = $e.Key
      if (-not ($cur.rows.ContainsKey($c) -and $cur.rows[$c].v -gt 0)) {
        $sold.Add(@($c, $e.Value.name, [math]::Round(100 * $e.Value.v / $prevTotal, 2), $c))
      }
    }
    $entry = [ordered]@{
      id = $fund.id; name = $fund.name; manager = $fund.manager; cik = $fund.cik
      period = $latest.period; prevPeriod = $(if ($filings.Count -gt 1) { $filings[1].period } else { "" })
      filed = $latest.filed; holdings = $ranked.Count; top = $fund.top
      positions = $positions; sold = $sold
    }
    $pending.Add($entry)
    $results.Add($entry)
    Save-Json $statePath ([ordered]@{ version = 3; period = $latest.period; since = $since })
    } catch {
      # Un fondo con problemas no frena al resto: se conserva su dato anterior.
      Write-Log ("Fondos: error con {0}: {1}" -f $fund.name, $_.Exception.Message)
      $tableCache.Clear()
      if ($prevById.ContainsKey($fund.id)) { $results.Add($prevById[$fund.id]) }
    }
  }

  # Ticker de cada CUSIP (el CUSIP queda al final de cada fila: así los que
  # faltan se completan en una corrida posterior, aunque el fondo no cambie).
  $need = New-Object System.Collections.Generic.List[string]
  foreach ($e in $results) { foreach ($p in $e.positions) { $need.Add($p[7]) }; foreach ($s in $e.sold) { $need.Add($s[3]) } }
  Resolve-Cusips $need.ToArray()
  foreach ($e in $results) {
    foreach ($p in $e.positions) { if ($cusipMap.ContainsKey($p[7])) { $p[0] = [string]$cusipMap[$p[7]] } }
    foreach ($s in $e.sold) { if ($cusipMap.ContainsKey($s[3])) { $s[0] = [string]$cusipMap[$s[3]] } }
  }
  Save-Json (Join-Path $fundsDir "funds.json") ([ordered]@{
    updated = (Get-Date).ToUniversalTime().ToString("yyyy-MM-ddTHH:mm:ssZ")
    funds = $results
  })
  Write-Log ("Fondos: {0} fondos ({1} actualizados)" -f $results.Count, $pending.Count)
}

# ============================================================================
# --- CEDEARs vigentes en BYMA (datos abiertos de BYMA; si falla, queda el archivo anterior)
# Código BYMA -> ticker de EE. UU. cuando no coinciden.
$CEDEAR_ALIAS = @{
  "BRKB" = "BRK.B"; "DISN" = "DIS"; "BA.C" = "BAC"; "NOKA" = "NOK"; "TRVV" = "TRV"; "KOFM" = "KOF"
  "BNG" = "BG"; "DTEA" = "DTEGY"; "BNY" = "BK"; "MRSH" = "MMC"; "EMBJ" = "ERJ"
}
function Update-Cedears {
  try {
    $body = '{"excludeZeroPxAndQty":false,"T2":true,"T1":false,"T0":false}'
    $content = New-Object System.Net.Http.StringContent($body, [Text.Encoding]::UTF8, "application/json")
    $res = $otherHttp.PostAsync("https://open.bymadata.com.ar/vanoms-be-core/rest/api/bymadata/free/cedears", $content).GetAwaiter().GetResult()
    $status = [int]$res.StatusCode
    $txt = if ($status -eq 200) { $res.Content.ReadAsStringAsync().GetAwaiter().GetResult() } else { $null }
    $res.Dispose()
    if (-not $txt) { Write-Log "CEDEARs: BYMA respondió $status, se conserva la lista anterior"; return }
    $syms = New-Object "System.Collections.Generic.HashSet[string]"
    foreach ($r in (ConvertFrom-JsonArray $txt)) { if ($r.denominationCcy -eq "ARS" -and $r.symbol) { [void]$syms.Add(([string]$r.symbol).ToUpper()) } }
    if ($syms.Count -lt 200) { Write-Log "CEDEARs: lista incompleta ($($syms.Count)), se conserva la anterior"; return }
    $map = [ordered]@{}
    foreach ($s in ($syms | Sort-Object)) {
      # "AAPLB", "AMD.B": otras series del mismo CEDEAR.
      if ($s -match '^(.+?)\.*B$' -and $syms.Contains($Matches[1])) { continue }
      $us = if ($CEDEAR_ALIAS.ContainsKey($s)) { $CEDEAR_ALIAS[$s] } else { $s }
      $map[$us] = $s
    }
    if ($map.Contains("GOOGL")) { $map["GOOG"] = "GOOGL" }
    # Un CEDEAR sin cotización un día no aparece en la lista: se lo conserva 30 días
    # desde la última vez que se lo vio. Así las bajas salen solas y las altas entran solas.
    $path = Join-Path $OutDir "cedears.json"
    $today = (Get-Date).ToString("yyyy-MM-dd"); $limit = (Get-Date).AddDays(-30).ToString("yyyy-MM-dd")
    $prev = Read-Json $path
    $all = @{}
    if ($prev -and $prev.seen) {
      foreach ($q in $prev.seen.PSObject.Properties) {
        if ([string]$q.Value[1] -ge $limit) { $all[$q.Name] = @([string]$q.Value[0], [string]$q.Value[1]) }
      }
    }
    foreach ($k in $map.Keys) { $all[$k] = @($map[$k], $today) }
    $outMap = [ordered]@{}; $seen = [ordered]@{}
    foreach ($k in ($all.Keys | Sort-Object)) { $outMap[$k] = $all[$k][0]; $seen[$k] = $all[$k] }
    Save-Json $path ([ordered]@{
      updated = (Get-Date).ToUniversalTime().ToString("yyyy-MM-ddTHH:mm:ssZ"); source = "BYMA"; map = $outMap; seen = $seen })
    Write-Log "CEDEARs: $($map.Count) cotizando hoy en BYMA, $($outMap.Count) vigentes"
  } catch { Write-Log "CEDEARs: error ($($_.Exception.Message)), se conserva la lista anterior" }
}

Update-Cedears
if (-not $SkipFunds) { Update-Funds }
if (-not $SkipInsiders) { Update-Insiders }
Write-Log ("Listo: {0} pedidos a la SEC en {1:N1} min" -f $script:secRequests, ((Get-Date) - $started).TotalMinutes)
