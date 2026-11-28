param(
  [string]$OutDir = (Join-Path $PSScriptRoot '..\icons')
)

Add-Type -AssemblyName System.Drawing

function New-RoundedPath {
  param(
    [single]$X,
    [single]$Y,
    [single]$W,
    [single]$H,
    [single]$R
  )
  $path = New-Object System.Drawing.Drawing2D.GraphicsPath
  $d = $R * 2
  $path.AddArc($X, $Y, $d, $d, 180, 90)
  $path.AddArc($X + $W - $d, $Y, $d, $d, 270, 90)
  $path.AddArc($X + $W - $d, $Y + $H - $d, $d, $d, 0, 90)
  $path.AddArc($X, $Y + $H - $d, $d, $d, 90, 90)
  $path.CloseFigure()
  return $path
}

function New-LightTabIcon {
  param(
    [int]$Size,
    [string]$Path
  )

  $bitmap = New-Object System.Drawing.Bitmap($Size, $Size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
  $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
  $graphics.Clear([System.Drawing.Color]::Transparent)

  $s = [single]$Size
  $radius = [single]($s * 0.235)
  $shape = New-RoundedPath -X 0.5 -Y 0.5 -W ($s - 1) -H ($s - 1) -R $radius

  $rect = New-Object System.Drawing.RectangleF(0, 0, $s, $s)
  $background = New-Object System.Drawing.Drawing2D.LinearGradientBrush(
    $rect,
    [System.Drawing.Color]::FromArgb(255, 24, 69, 61),
    [System.Drawing.Color]::FromArgb(255, 8, 13, 15),
    [single]45
  )
  $graphics.FillPath($background, $shape)

  $edge = New-Object System.Drawing.Pen(
    [System.Drawing.Color]::FromArgb(46, 255, 255, 255),
    [single][Math]::Max(1.0, $s * 0.012)
  )
  $graphics.DrawPath($edge, $shape)

  # soft halo
  $haloRadius = [single]($s * 0.225)
  $haloBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(30, 158, 240, 223))
  $graphics.FillEllipse(
    $haloBrush,
    [single]($s * 0.5 - $haloRadius),
    [single]($s * 0.375 - $haloRadius),
    [single]($haloRadius * 2),
    [single]($haloRadius * 2)
  )

  # sun
  $sunRadius = [single]($s * 0.145)
  $sunBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 158, 240, 223))
  $graphics.FillEllipse(
    $sunBrush,
    [single]($s * 0.5 - $sunRadius),
    [single]($s * 0.375 - $sunRadius),
    [single]($sunRadius * 2),
    [single]($sunRadius * 2)
  )

  # horizon lines
  $lineOneW = [single]($s * 0.50)
  $lineOneH = [single][Math]::Max(1.4, $s * 0.055)
  $lineOne = New-RoundedPath -X ([single](($s - $lineOneW) / 2)) -Y ([single]($s * 0.635)) -W $lineOneW -H $lineOneH -R ([single]($lineOneH / 2))
  $lineOneBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(242, 224, 247, 240))
  $graphics.FillPath($lineOneBrush, $lineOne)

  $lineTwoW = [single]($s * 0.27)
  $lineTwoH = [single][Math]::Max(1.2, $s * 0.045)
  $lineTwo = New-RoundedPath -X ([single](($s - $lineTwoW) / 2)) -Y ([single]($s * 0.74)) -W $lineTwoW -H $lineTwoH -R ([single]($lineTwoH / 2))
  $lineTwoBrush = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(150, 224, 247, 240))
  $graphics.FillPath($lineTwoBrush, $lineTwo)

  $bitmap.Save($Path, [System.Drawing.Imaging.ImageFormat]::Png)

  $lineTwoBrush.Dispose()
  $lineTwo.Dispose()
  $lineOneBrush.Dispose()
  $lineOne.Dispose()
  $sunBrush.Dispose()
  $haloBrush.Dispose()
  $edge.Dispose()
  $background.Dispose()
  $shape.Dispose()
  $graphics.Dispose()
  $bitmap.Dispose()
}

if (-not (Test-Path $OutDir)) {
  New-Item -ItemType Directory -Force $OutDir | Out-Null
}

foreach ($size in @(16, 32, 48, 128)) {
  $path = Join-Path $OutDir ("icon{0}.png" -f $size)
  New-LightTabIcon -Size $size -Path $path
  Write-Output ("wrote " + $path)
}