#!/bin/bash

# 1. Instalar Rust (en Linux/Mac)
# Nota para Windows: Descargar rustup-init.exe desde https://rustup.rs/
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
source $HOME/.cargo/env
rustup default stable

# 2. Instalar dependencias de Node.js
# (Asegúrate de estar en la carpeta donde está package.json antes de ejecutar esto)
npm install

# 3. Para ejecutar la app en modo desarrollo:
# Descomenta la siguiente línea si quieres que el script arranque la app (se quedará corriendo y bloqueará la terminal)
# npm run tauri dev

# 4. Para compilar el instalador para producción:
# (Ejecuta esto en tu terminal de forma manual cuando estés listo para publicar)
# npm run tauri build