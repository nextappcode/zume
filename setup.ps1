<#
.SYNOPSIS
Script de configuración e inicio rápido para Zume (Windows)
Este script verifica que tengas las herramientas necesarias, instala las dependencias de Node y arranca el entorno de desarrollo.
#>

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Configuracion de Zume para Windows  " -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# 1. Comprobar si npm/Node.js están instalados
if (!(Get-Command npm -ErrorAction SilentlyContinue)) {
    Write-Host "ERROR: No se encontró 'npm'. Necesitas instalar Node.js primero." -ForegroundColor Red
    Write-Host "Descárgalo desde: https://nodejs.org/" -ForegroundColor Yellow
    Pause
    exit
}

# 2. Comprobar si Rust/Cargo están instalados
if (!(Get-Command cargo -ErrorAction SilentlyContinue)) {
    Write-Host "ERROR: No se encontró 'cargo' o 'rustc'. Necesitas instalar Rust." -ForegroundColor Red
    Write-Host "Descárgalo desde: https://rustup.rs/ (Instalador rustup-init.exe)" -ForegroundColor Yellow
    Pause
    exit
}

# 3. Instalar dependencias si no existen o para actualizarlas
Write-Host "[1/2] Instalando dependencias del proyecto (npm install)..." -ForegroundColor Yellow
npm install

if ($LASTEXITCODE -ne 0) {
    Write-Host "Ocurrió un error al instalar las dependencias de Node.js." -ForegroundColor Red
    Pause
    exit
}
Write-Host "Dependencias instaladas con éxito." -ForegroundColor Green
Write-Host ""

# 4. Ejecutar entorno de desarrollo
Write-Host "[2/2] Iniciando el entorno de desarrollo de Tauri..." -ForegroundColor Yellow
Write-Host "La primera vez puede tardar unos minutos en compilar el backend de Rust." -ForegroundColor Cyan
Write-Host ""
npm run tauri dev
