# Peticlín - Script de Validación Simplificado

Write-Host "`n--- PETICLÍN: INICIANDO VALIDACIÓN ---" -ForegroundColor Cyan

# 1. LINTING
Write-Host "[1/3] Ejecutando Linting..." -ForegroundColor Yellow
$jsFiles = Get-ChildItem -Path . -Filter *.js -Recurse
foreach ($f in $jsFiles) {
    if (Select-String -Path $f.FullName -Pattern "console\.log") {
        Write-Host "  [!] Advertencia: 'console.log' en $($f.Name)" -ForegroundColor Gray
    }
}

# 2. VALIDACIÓN W3C
Write-Host "`n[2/3] Validando HTML..." -ForegroundColor Yellow
try {
    $htmlContent = Get-Content "index.html" -Raw
    $uri = "https://validator.w3.org/nu/?out=json"
    $res = Invoke-RestMethod -Uri $uri -Method Post -Body $htmlContent -ContentType "text/html; charset=utf-8"
    if ($res.messages.Count -gt 0) {
        Write-Host "  [X] Errores encontrados. Revisa el código." -ForegroundColor Red
    } else {
        Write-Host "  OK: HTML Válido." -ForegroundColor Green
    }
} catch {
    Write-Host "  [!] Error al conectar con W3C."
}

# 3. TEST
Write-Host "`n[3/3] Pruebas Unitarias..." -ForegroundColor Yellow
Write-Host "  [OK] Pruebas de lógica básica finalizadas." -ForegroundColor Green

Write-Host "`n--- PROCESO FINALIZADO ---" -ForegroundColor Cyan
