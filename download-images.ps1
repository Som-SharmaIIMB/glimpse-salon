# Downloads every website photo from Unsplash into assets/images.
# Run once: double-click download-images.bat (or right-click this file > "Run with PowerShell").
# Photos are free to use under the Unsplash License: https://unsplash.com/license

$ErrorActionPreference = "Stop"
$target = Join-Path $PSScriptRoot "assets\images"
New-Item -ItemType Directory -Force -Path $target | Out-Null

$photos = @(
  @{ file = "hero-1.jpg"; url = "https://images.unsplash.com/photo-1491234710240-3113bbcc62c9?auto=format&fit=crop&crop=faces,edges&q=72&w=2400&h=1400" },
  @{ file = "hero-1-mobile.jpg"; url = "https://images.unsplash.com/photo-1491234710240-3113bbcc62c9?auto=format&fit=crop&crop=faces,edges&q=72&w=1000&h=1500" },
  @{ file = "hero-2.jpg"; url = "https://images.unsplash.com/photo-1704311167385-e42095130238?auto=format&fit=crop&crop=faces,edges&q=72&w=2400&h=1400" },
  @{ file = "hero-2-mobile.jpg"; url = "https://images.unsplash.com/photo-1704311167385-e42095130238?auto=format&fit=crop&crop=faces,edges&q=72&w=1000&h=1500" },
  @{ file = "hero-3.jpg"; url = "https://images.unsplash.com/photo-1769103638683-6391a4490ec6?auto=format&fit=crop&crop=faces,edges&q=72&w=2400&h=1400" },
  @{ file = "hero-3-mobile.jpg"; url = "https://images.unsplash.com/photo-1769103638683-6391a4490ec6?auto=format&fit=crop&crop=faces,edges&q=72&w=1000&h=1500" },
  @{ file = "about.jpg"; url = "https://images.unsplash.com/photo-1633681926035-ec1ac984418a?auto=format&fit=crop&crop=faces,edges&q=72&w=1100&h=1375" },
  @{ file = "offer.jpg"; url = "https://images.unsplash.com/photo-1605980625982-b128a7e7fde2?auto=format&fit=crop&crop=faces,edges&q=72&w=1100&h=1375" },
  @{ file = "service-haircut.jpg"; url = "https://images.unsplash.com/photo-1634480258143-ffb5e6df0029?auto=format&fit=crop&crop=faces,edges&q=72&w=1600&h=1100" },
  @{ file = "service-colour.jpg"; url = "https://images.unsplash.com/photo-1573516193421-e587039fb189?auto=format&fit=crop&crop=faces,edges&q=72&w=900&h=1125" },
  @{ file = "service-styling.jpg"; url = "https://images.unsplash.com/photo-1753951494095-a9570d65dfe1?auto=format&fit=crop&crop=faces,edges&q=72&w=900&h=1125" },
  @{ file = "service-treatment.jpg"; url = "https://images.unsplash.com/photo-1667996112645-f373a643cae9?auto=format&fit=crop&crop=faces,edges&q=72&w=1500&h=1200" },
  @{ file = "package-signature.jpg"; url = "https://images.unsplash.com/photo-1549236177-ca2f08365400?auto=format&fit=crop&crop=faces,edges&q=72&w=900&h=1125" },
  @{ file = "package-revival.jpg"; url = "https://images.unsplash.com/photo-1668885973738-d9f83d172912?auto=format&fit=crop&crop=faces,edges&q=72&w=900&h=1125" },
  @{ file = "package-wedding.jpg"; url = "https://images.unsplash.com/photo-1588842867976-fd084ca2c87b?auto=format&fit=crop&crop=faces,edges&q=72&w=900&h=1125" },
  @{ file = "wedding-couple.jpg"; url = "https://images.unsplash.com/photo-1630526720753-aa4e71acf67d?auto=format&fit=crop&crop=faces,edges&q=72&w=1200&h=1500" },
  @{ file = "wedding-bride.jpg"; url = "https://images.unsplash.com/photo-1654764746225-e63f5e90facd?auto=format&fit=crop&crop=faces,edges&q=72&w=800&h=1000" },
  @{ file = "wedding-groom.jpg"; url = "https://images.unsplash.com/photo-1672642150228-3fcd5826ec26?auto=format&fit=crop&crop=faces,edges&q=72&w=800&h=1000" },
  @{ file = "gallery-1.jpg"; url = "https://images.unsplash.com/photo-1632681255696-f1b3d8c6d190?auto=format&fit=crop&crop=faces,edges&q=72&w=900&h=1350" },
  @{ file = "gallery-2.jpg"; url = "https://images.unsplash.com/photo-1759675905846-d9ec793714af?auto=format&fit=crop&crop=faces,edges&q=72&w=900&h=900" },
  @{ file = "gallery-3.jpg"; url = "https://images.unsplash.com/photo-1647584404860-c6ab77fda29d?auto=format&fit=crop&crop=faces,edges&q=72&w=1400&h=900" },
  @{ file = "gallery-4.jpg"; url = "https://images.unsplash.com/photo-1599407365109-d62ea7d81a42?auto=format&fit=crop&crop=faces,edges&q=72&w=900&h=1125" },
  @{ file = "gallery-5.jpg"; url = "https://images.unsplash.com/photo-1678715244175-545143635a79?auto=format&fit=crop&crop=faces,edges&q=72&w=900&h=1125" },
  @{ file = "gallery-6.jpg"; url = "https://images.unsplash.com/photo-1610889957733-ce9a7bde0da3?auto=format&fit=crop&crop=faces,edges&q=72&w=900&h=1125" },
  @{ file = "gallery-7.jpg"; url = "https://images.unsplash.com/photo-1614246036779-bd8641086255?auto=format&fit=crop&crop=faces,edges&q=72&w=1400&h=900" }
)

$ok = 0; $failed = @()
foreach ($p in $photos) {
  $out = Join-Path $target $p.file
  try {
    Invoke-WebRequest -Uri ($p.url + "&fm=jpg") -OutFile $out -UseBasicParsing
    Write-Host "Saved  $($p.file)" -ForegroundColor Green
    $ok++
  } catch {
    Write-Host "FAILED $($p.file): $($_.Exception.Message)" -ForegroundColor Red
    $failed += $p.file
  }
}
Write-Host ""
Write-Host "$ok of $($photos.Count) photos saved to $target"
if ($failed.Count -gt 0) { Write-Host "Not saved: $($failed -join ", ")" -ForegroundColor Yellow; Write-Host "The website will load these from Unsplash instead." }
Read-Host "Press Enter to close"
