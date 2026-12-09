# OtakuCity - gera automaticamente páginas Open Graph para imagens das galerias.
# Compatível com Windows PowerShell 5.1+ (incluído no Windows).
$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$jsDir = Join-Path $root 'js'
$imgDir = Join-Path $root 'img'
$shareDir = Join-Path $root 'share'
$baseUrl = 'https://otakucity.com.br'

if (-not (Test-Path $jsDir -PathType Container)) {
    Write-Host "ERRO: não encontrei a pasta js em: $root" -ForegroundColor Red
    exit 1
}
if (-not (Test-Path $imgDir -PathType Container)) {
    Write-Host "ERRO: não encontrei a pasta img em: $root" -ForegroundColor Red
    exit 1
}
New-Item -ItemType Directory -Path $shareDir -Force | Out-Null

# Procura caminhos de imagens dentro dos scripts das galerias.
$pattern = '/img/([^"''\s<>]+)'
$images = New-Object 'System.Collections.Generic.HashSet[string]' ([StringComparer]::OrdinalIgnoreCase)
$missing = New-Object 'System.Collections.Generic.HashSet[string]' ([StringComparer]::OrdinalIgnoreCase)
$galleryFiles = Get-ChildItem -Path $jsDir -Filter '*-gallery.js' -File
foreach ($file in $galleryFiles) {
    $content = Get-Content -LiteralPath $file.FullName -Raw -Encoding UTF8
    foreach ($match in [regex]::Matches($content, $pattern)) {
        $path = $match.Groups[1].Value -replace '[?#].*$', ''
        $name = [System.IO.Path]::GetFileName($path)
        if ([string]::IsNullOrWhiteSpace($name)) { continue }
        if (Test-Path (Join-Path $imgDir $name) -PathType Leaf) {
            [void]$images.Add($name)
        } else {
            [void]$missing.Add($name)
        }
    }
}

$encoding = New-Object System.Text.UTF8Encoding($false)
$created = 0
foreach ($name in $images) {
    $escaped = [Uri]::EscapeDataString($name)
    $imageUrl = "$baseUrl/img/$escaped"
    $pageUrl = "$baseUrl/share/$escaped.html"
    $titleText = "OtakuCity | Placa decorativa $name"
    $description = 'Confira esta placa decorativa no catálogo OtakuCity. Peça pelo WhatsApp.'
    $altText = "Placa decorativa OtakuCity $name"
    $title = [System.Net.WebUtility]::HtmlEncode($titleText)
    $desc = [System.Net.WebUtility]::HtmlEncode($description)
    $alt = [System.Net.WebUtility]::HtmlEncode($altText)
    $html = @"
<!doctype html>
<html lang="pt-BR"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>$title</title>
<meta property="og:type" content="website">
<meta property="og:site_name" content="OtakuCity">
<meta property="og:title" content="$title">
<meta property="og:description" content="$desc">
<meta property="og:image" content="$imageUrl">
<meta property="og:image:secure_url" content="$imageUrl">
<meta property="og:image:alt" content="$alt">
<meta property="og:url" content="$pageUrl">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="$title">
<meta name="twitter:description" content="$desc">
<meta name="twitter:image" content="$imageUrl">
<link rel="canonical" href="$pageUrl">
<meta name="robots" content="index,follow">
</head><body style="font-family:Arial,sans-serif;text-align:center;padding:20px">
<img style="max-width:100%;max-height:85vh" src="$imageUrl" alt="$alt">
<p><a href="$baseUrl/">Ver catálogo OtakuCity</a></p>
</body></html>
"@
    $target = Join-Path $shareDir ($name + '.html')
    [System.IO.File]::WriteAllText($target, $html, $encoding)
    $created++
}

Write-Host "`nGerador OG do OtakuCity concluído!" -ForegroundColor Green
Write-Host "Galerias verificadas: $($galleryFiles.Count)"
Write-Host "Pré-vias criadas/atualizadas: $created"
if ($missing.Count -gt 0) {
    Write-Host "ATENÇÃO: $($missing.Count) imagens citadas no JS não foram encontradas na pasta img:" -ForegroundColor Yellow
    $missing | Select-Object -First 15 | ForEach-Object { Write-Host " - $_" }
    if ($missing.Count -gt 15) { Write-Host " ... e outras. Confira os nomes/caminhos." }
}
Write-Host "As páginas antigas que não estão mais nas galerias foram preservadas."
