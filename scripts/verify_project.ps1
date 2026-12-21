#requires -Version 5.1
<#
.SYNOPSIS
  Sanity-check the Light Tab extension project before a release.

.DESCRIPTION
  Checks manifest/version consistency across docs, required extension files,
  DOM ids cached by newtab.js, and that an existing dist zip matches the
  current source. Exits non-zero when any check fails.

.EXAMPLE
  powershell -NoProfile -ExecutionPolicy Bypass -File scripts/verify_project.ps1
#>

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression.FileSystem

$root = Split-Path -Parent $PSScriptRoot
$failures = New-Object System.Collections.Generic.List[string]
$warnings = New-Object System.Collections.Generic.List[string]

function Fail {
  param([string]$Message)
  $failures.Add($Message)
  Write-Host "  FAIL $Message" -ForegroundColor Red
}

function Warn {
  param([string]$Message)
  $warnings.Add($Message)
  Write-Host "  WARN $Message" -ForegroundColor Yellow
}

function Pass {
  param([string]$Message)
  Write-Host "  ok   $Message" -ForegroundColor DarkGray
}

function Read-Utf8 {
  param([string]$RelativePath)
  return [System.IO.File]::ReadAllText((Join-Path $root $RelativePath), [System.Text.Encoding]::UTF8)
}

function Get-BytesHash {
  param([byte[]]$Bytes)
  $sha = [System.Security.Cryptography.SHA256]::Create()
  try {
    return [BitConverter]::ToString($sha.ComputeHash($Bytes)).Replace('-', '')
  } finally {
    $sha.Dispose()
  }
}

Write-Host '== Manifest and files =='

$manifestPath = Join-Path $root 'manifest.json'
if (-not (Test-Path -LiteralPath $manifestPath)) {
  Fail 'manifest.json is missing'
} else {
  try {
    $manifest = (Read-Utf8 'manifest.json') | ConvertFrom-Json
    Pass "manifest.json parsed (version $($manifest.version))"
  } catch {
    Fail "manifest.json is not valid JSON: $($_.Exception.Message)"
    $manifest = $null
  }
}

$version = $null
if ($manifest) {
  $version = [string]$manifest.version
  if ($version -notmatch '^\d+\.\d+\.\d+$') {
    Fail "manifest version '$version' is not x.y.z"
  }

  $newtab = [string]$manifest.chrome_url_overrides.newtab
  if (-not $newtab -or -not (Test-Path -LiteralPath (Join-Path $root $newtab))) {
    Fail "chrome_url_overrides.newtab does not point to an existing file: '$newtab'"
  } else {
    Pass "newtab override -> $newtab"
  }

  $required = @(
    'manifest.json', 'newtab.html', 'newtab.css', 'newtab.js', 'theme-init.js',
    'README.md', 'LICENSE'
  )
  foreach ($name in $required) {
    if (-not (Test-Path -LiteralPath (Join-Path $root $name) -PathType Leaf)) {
      Fail "required file is missing: $name"
    }
  }

  $iconNames = @()
  if ($manifest.icons) {
    foreach ($prop in $manifest.icons.PSObject.Properties) {
      $iconNames += [string]$prop.Value
    }
  } else {
    Fail 'manifest.json has no icons'
  }
  foreach ($name in $iconNames) {
    if (-not (Test-Path -LiteralPath (Join-Path $root $name) -PathType Leaf)) {
      Fail "icon referenced by manifest is missing: $name"
    }
  }
  if ($iconNames.Count -gt 0 -and @($iconNames | Where-Object { $iconNames -contains $_ }).Count -gt 0) {
    $present = @($iconNames | Where-Object { Test-Path -LiteralPath (Join-Path $root $_) -PathType Leaf })
    if ($present.Count -eq $iconNames.Count) {
      Pass "all $($iconNames.Count) manifest icons exist"
    }
  }
}

Write-Host '== Version references =='

if ($version) {
  $checks = @(
    @{ Name = 'README badge';         Path = 'README.md';         Pattern = 'version-(\d+\.\d+\.\d+)-' },
    @{ Name = 'CHANGELOG top entry';  Path = 'CHANGELOG.md';      Pattern = '(?m)^##\s+(\d+\.\d+\.\d+)' },
    @{ Name = 'newtab.html about';    Path = 'newtab.html';       Pattern = 'class="about-name">[^<]*<span>v(\d+\.\d+\.\d+)</span>' },
    @{ Name = 'RELEASE_NOTES Tag';    Path = 'RELEASE_NOTES.md';  Pattern = 'Tag:\s*v(\d+\.\d+\.\d+)' },
    @{ Name = 'RELEASE_NOTES Asset';  Path = 'RELEASE_NOTES.md';  Pattern = 'Asset:\s*light-tab-(\d+\.\d+\.\d+)\.zip' }
  )

  foreach ($check in $checks) {
    $filePath = Join-Path $root $check.Path
    if (-not (Test-Path -LiteralPath $filePath -PathType Leaf)) {
      Fail "$($check.Name): $($check.Path) is missing"
      continue
    }
    $text = Read-Utf8 $check.Path
    $match = [regex]::Match($text, $check.Pattern)
    if (-not $match.Success) {
      Fail "$($check.Name): version pattern not found in $($check.Path)"
    } elseif ($match.Groups[1].Value -ne $version) {
      Fail "$($check.Name): found $($match.Groups[1].Value), manifest is $version"
    } else {
      Pass "$($check.Name) = $version"
    }
  }
}

Write-Host '== DOM ids =='

$jsPath = Join-Path $root 'newtab.js'
$htmlPath = Join-Path $root 'newtab.html'
if ((Test-Path -LiteralPath $jsPath) -and (Test-Path -LiteralPath $htmlPath)) {
  $js = Read-Utf8 'newtab.js'
  $html = Read-Utf8 'newtab.html'

  $cachedIds = New-Object System.Collections.Generic.HashSet[string]
  foreach ($match in [regex]::Matches($js, "(?m)^\s*[A-Za-z0-9_]+:\s*\`$\('#([A-Za-z0-9_-]+)'")) {
    [void]$cachedIds.Add($match.Groups[1].Value)
  }

  $htmlIds = New-Object System.Collections.Generic.HashSet[string]
  foreach ($match in [regex]::Matches($html, 'id="([A-Za-z0-9_-]+)"')) {
    [void]$htmlIds.Add($match.Groups[1].Value)
  }

  $missingIds = @($cachedIds | Where-Object { -not $htmlIds.Contains($_) } | Sort-Object)
  if ($missingIds.Count -gt 0) {
    Fail "ids cached in newtab.js but absent from newtab.html: $($missingIds -join ', ')"
  } else {
    Pass "$($cachedIds.Count) cached DOM ids found in newtab.html"
  }
}

Write-Host '== Release package =='

if ($version) {
  $distDir = Join-Path $root 'dist'
  $zipPath = Join-Path $distDir "light-tab-$version.zip"
  if (-not (Test-Path -LiteralPath $zipPath -PathType Leaf)) {
    Warn "dist/light-tab-$version.zip is not built (build before publishing)"
  } else {
    $expected = New-Object System.Collections.Generic.List[string]
    @('manifest.json', 'newtab.html', 'newtab.css', 'newtab.js', 'theme-init.js', 'README.md', 'LICENSE') |
      ForEach-Object { $expected.Add($_) }
    $iconDir = Join-Path $root 'icons'
    if (Test-Path -LiteralPath $iconDir) {
      Get-ChildItem -LiteralPath $iconDir -Filter '*.png' -File |
        Sort-Object Name |
        ForEach-Object { $expected.Add("icons/$($_.Name)") }
    }

    $zip = [System.IO.Compression.ZipFile]::OpenRead($zipPath)
    try {
      $entries = @{}
      foreach ($entry in $zip.Entries) { $entries[$entry.FullName] = $entry }

      $zipProblems = New-Object System.Collections.Generic.List[string]
      foreach ($name in $expected) {
        if (-not $entries.ContainsKey($name)) {
          $zipProblems.Add("missing entry $name")
          continue
        }
        $sourcePath = Join-Path $root $name
        if (-not (Test-Path -LiteralPath $sourcePath -PathType Leaf)) {
          $zipProblems.Add("source file missing for $name")
          continue
        }
        $entry = $entries[$name]
        $stream = $entry.Open()
        $memory = New-Object System.IO.MemoryStream
        try {
          $stream.CopyTo($memory)
        } finally {
          $stream.Dispose()
        }
        $zipHash = Get-BytesHash $memory.ToArray()
        $memory.Dispose()
        $sourceHash = Get-BytesHash ([System.IO.File]::ReadAllBytes($sourcePath))
        if ($zipHash -ne $sourceHash) { $zipProblems.Add("content differs: $name") }
      }
      foreach ($key in $entries.Keys) {
        if (-not $expected.Contains($key)) { $zipProblems.Add("unexpected entry $key") }
      }

      if ($zipProblems.Count -gt 0) {
        Fail "dist/light-tab-$version.zip does not match the current source: $($zipProblems -join '; ')"
      } else {
        Pass "dist/light-tab-$version.zip matches current source ($($expected.Count) files)"
      }
    } finally {
      $zip.Dispose()
    }
  }

  if (Test-Path -LiteralPath $distDir) {
    $older = @(Get-ChildItem -LiteralPath $distDir -Filter '*.zip' -File |
      Where-Object { $_.Name -ne "light-tab-$version.zip" } |
      ForEach-Object { $_.Name })
    if ($older.Count -gt 0) {
      Warn "older packages still in dist/: $($older -join ', ')"
    }
  }
}

Write-Host ''
if ($warnings.Count -gt 0) {
  Write-Host "Warnings: $($warnings.Count)" -ForegroundColor Yellow
}
if ($failures.Count -gt 0) {
  Write-Host "FAILED: $($failures.Count) problem(s)" -ForegroundColor Red
  exit 1
}
Write-Host 'All checks passed.' -ForegroundColor Green
exit 0
