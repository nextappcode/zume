# Zume 🔍🖊️

**Zume** es una potente y ligera herramienta de presentación, anotación y grabación de pantalla para Windows, construida con **Rust** y **Tauri**. Inspirada en la clásica herramienta ZoomIt, Zume lleva la experiencia al siguiente nivel ofreciendo rendimiento nativo, funciones avanzadas de grabación, soporte para portapapeles y una interfaz moderna.

---

## ✨ Características Principales

- **🔍 Zoom en Vivo y Paneo (`Alt + Rueda`)**
  Acerca y aleja la pantalla en tiempo real sin perder rendimiento. Desplaza el ratón hacia los bordes para panear la vista ampliada.

- **🖊️ Anotación sobre el Escritorio (`Alt + 1`)**
  Dibuja libremente sobre cualquier ventana o aplicación.
  - Formas: Flechas (`Shift`), Rectángulos (`Ctrl`), Elipses (`Tab`).
  - Textos (`T`), Resaltador de código y Pizarras virtuales Blanca/Negra (`W` / `K`).
  - Herramientas de edición: Deshacer (`Z`), Borrador preciso (`Alt + Click`) y Limpiar todo (`E`).

- **✂️ Captura Rápida (`Alt + 2`)**
  Recorta instantáneamente un área de la pantalla. Se copia automáticamente al portapapeles y se guarda en tu carpeta local.

- **⏱️ Temporizador de Pausa (`Alt + 3`)**
  Muestra un reloj en pantalla gigante para pausas en reuniones o clases. Totalmente ajustable con la rueda del ratón y redimensionable con `+` y `-`.

- **🎥 Grabación de Video y Audio (`Alt + 4`)**
  Graba tu pantalla con una calidad excelente (.mp4) o captura únicamente el audio (.mp3). Cuenta con un mezclador interno en Rust para grabar **audio del sistema (PC)** y **micrófono** simultáneamente y sin retardo.

- **📖 Reconocimiento de Texto OCR NATIVO (`Alt + 5`)**
  Extrae texto instantáneamente de cualquier área de la pantalla utilizando el motor nativo de Windows (`Windows.Media.Ocr`). El texto es reconocido y copiado directamente a tu portapapeles en milisegundos con alta precisión.

- **🎙️ Dictado por Voz de Windows (`Alt + 6`)**
  Activa instantáneamente la herramienta de dictado por voz nativa de Windows en cualquier aplicación de edición (Word, Bloc de notas, navegadores, etc.). Coloca el cursor en el cuadro de texto que desees, presiona el atajo y empieza a dictar de forma fluida.

- **📋 Portapapeles Interactivo**
  Pega cualquier imagen copiando y presionando `Ctrl + V`. Podrás moverla, redimensionarla de las esquinas o borrarla de la pantalla.

---

## 🛠️ Tecnologías

- **[Tauri](https://tauri.app/)**: Framework para construir aplicaciones de escritorio más rápidas, seguras y ligeras.
- **[Rust](https://www.rust-lang.org/)**: Motor backend para interceptar eventos globales del sistema operativo (Hooks de teclado/ratón) y procesar audio nativo.
- **[TypeScript](https://www.typescriptlang.org/) / Vite**: Lógica del frontend y renderizado en Canvas de alto rendimiento.

---

## 🚀 Instalación y Desarrollo

Zume está desarrollado para **Windows**. Necesitarás Node.js y el entorno de Rust instalados.

1. **Clona el repositorio**
   ```bash
   git clone https://github.com/TU_USUARIO/zume.git
   cd zume
   ```

2. **Instalación Rápida (Recomendado)**
   Si estás en Windows, simplemente haz clic derecho en el archivo `setup.ps1` y selecciona **Ejecutar con PowerShell**. Este script verificará tus dependencias, instalará los paquetes y lanzará el entorno de desarrollo automáticamente.

3. **Instalación Manual**
   ```bash
   # Instalar dependencias de Node.js
   npm install

   # Ejecutar en modo desarrollo
   npm run tauri dev
   ```

4. **Compilar para Producción (Crear el instalador .exe)**
   ```bash
   npm run tauri build
   ```
   El instalador se generará en la carpeta `src-tauri/target/release/bundle/`.

---

## 📸 Capturas de Pantalla
Visita el archivo [CAPTURAS.md](CAPTURAS.md) para ver la galería de imágenes de Zume en acción.

---

## 🤝 Contribuir
¡Las contribuciones son bienvenidas! Si deseas añadir nuevas formas geométricas, atajos o mejorar el rendimiento, siéntete libre de abrir un *Pull Request* o reportar un *Issue*.

---

## ©️ Créditos y Atribución

Este proyecto es **Open Source** (Código Abierto) y fue creado originalmente por **Jose Luis Mamani Caceres** (nextappcode). 

Eres libre de descargar, usar, estudiar y modificar el código para tus propios proyectos. Sin embargo, si publicas una versión modificada, haces un fork del repositorio o utilizas partes sustanciales de este código en otro proyecto, **es obligatorio mantener y hacer referencia explícita al creador original** en tu documentación y conservar el archivo de Licencia.

## 📄 Licencia
Este proyecto está bajo la [Licencia MIT](LICENSE). Esto significa que puedes usarlo libremente siempre y cuando incluyas el aviso de derechos de autor original y la renuncia de responsabilidad en cualquier copia o modificación del software.
