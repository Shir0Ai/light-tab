#requires -Version 5.1
<#
.SYNOPSIS
  PowerShell fallback for scripts/build_release.py (same files, same target).

.DESCRIPTION
  Reads the version from manifest.json and writes dist/light-tab-<version>.zip
  containing only the files that belong in the published extension. Use this
  when Python is unavailable; on machines with Python 3 prefer build_release.py.

.EXAMPLE
  powershell -NoProfile -ExecutionPolicy Bypass -File scripts/build_release.ps1
#>

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

$root = Split-Path -Parent $PSScriptRoot
$manifestPath = Join-Path $root 'manifest.json'
$manifest = [System.IO.File]::ReadAllText($manifestPath, [System.Text.Encoding]::UTF8) | ConvertFrom-Json
$version = [string]$manifest.version
if (-not $version) {
  Write-Error 'manifest.json has no version field'
  exit 1
}

$entries = New-Object System.Collections.Generic.List[string]
@('manifest.json', 'newtab.html', 'newtab.css', 'newtab.js', 'theme-init.js', 'README.md', 'LICENSE') |
  ForEach-Object { $entries.Add($_) }

$iconDir = Join-Path $root 'icons'
Get-ChildItem -LiteralPath $iconDir -Filter '*.png' -File |
  Sort-Object Name |
  ForEach-Object { $entries.Add("icons/$($_.Name)") }

$missing = @($entries | Where-Object { -not (Test-Path -LiteralPath (Join-Path $root $_) -PathType Leaf) })
if ($missing.Count -gt 0) {
  Write-Error ("missing files: " + ($missing -join ', '))
  exit 1
}

$dist = Join-Path $root 'dist'
if (-not (Test-Path -LiteralPath $dist)) {
  New-Item -ItemType Directory -Force -Path $dist | Out-Null
}

$target = Join-Path $dist "light-tab-$version.zip"
$temp = Join-Path $dist "light-tab-$version.zip.tmp"
if (Test-Path -LiteralPath $temp) { Remove-Item -LiteralPath $temp -Force }

$zip = [System.IO.Compression.ZipFile]::Open($temp, [System.IO.Compression.ZipArchiveMode]::Create)
try {
  foreach ($name in $entries) {
    $source = Join-Path $root $name
    [void][System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile(
      $zip, $source, $name, [System.IO.Compression.CompressionLevel]::Optimal
    )
  }
} finally {
  $zip.Dispose()
}

Move-Item -LiteralPath $temp -Destination $target -Force
Write-Host ("built dist/light-tab-{0}.zip ({1} bytes)" -f $version, (Get-Item -LiteralPath $target).Length)
exit 0
