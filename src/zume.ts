import { invoke } from '@tauri-apps/api/tauri';
import { listen } from '@tauri-apps/api/event';
import { appWindow } from '@tauri-apps/api/window';
import { writeText } from '@tauri-apps/api/clipboard';

// ── i18n ─────────────────────────────────────────────────────────────────────
export let currentLang: 'es' | 'en' = 'es';
export const translations = {
  es: {
    zoom: 'Zoom',
    highlighter: 'RESALTADOR',
    pen: 'LÁPIZ',
    color: 'Color',
    thickness: 'Grosor',
    writing: 'Escribiendo...',
    copied: '📸 Guardada en <b>Imágenes/mis_capturas</b><br>📋 Lista para pegar en cualquier app',
    errorCopy: '❌ Error al copiar',
    errorSave: '❌ Error al guardar',
    errorPaste: '❌ Error al pegar imagen',
    hideHint: 'Presiona ESC otra vez para ocultar',
    noSources: '⚠️ No hay fuentes de captura seleccionadas.',
    audioSaved: '✅ Grabación de audio guardada con éxito en Música/Zume Audios',
    videoSaving: '💾 Procesando y guardando video...',
    videoSaved: '✅ Grabación guardada con éxito!',
    errorRecord: '❌ Error al guardar grabación:',
    error: '❌ Error:',
    clipboardCopied: '📋 Copiado al portapapeles',
    recRegion: 'Grabar Zona',
    recRegionDesc: 'Selecciona el área a grabar',
    recRegionBtn: 'Dibujar Zona',
    recRegionClear: 'Quitar zona (pantalla completa)',
    recPreset169: 'Horizontal (16:9)',
    recPreset916: 'Vertical (9:16)',
    recPreset11: 'Cuadrado (1:1)',
    recPresetFree: 'Libre',
    recRegionActive: '✅ Zona activa',
    recTitleScreen: 'Grabación de Pantalla',
    recTitleAudio: 'Grabadora de Audio',
    camVideo: 'Cámara y Video',
    captureScreen: 'Capturar Pantalla Principal',
    audioConfig: 'Configuración de Audio',
    sysAudio: 'Audio del sistema (PC)',
    micAudio: 'Grabar con micrófono',
    defaultMic: 'Micrófono por defecto',
    micLabel: 'Micrófono',
    onlyAudio: 'Solo grabar audio',
    onlyAudioDesc: 'Archivo .mp3 de alta fidelidad',
    btnCancel: 'Cancelar',
    btnStart: 'Empezar',
    btnRecordAudio: 'Grabar Audio',
    creditsBtn: '¡Genial!',
    tabOthers: 'Otros',
    fC1Title: 'Modo Anotación (Alt + 1)',
    fC1L1: '<b>Ratón Izquierdo:</b> Dibujo libre.<br>',
    fC1L2: '<b>Shift + Ratón:</b> Flechas precisas.<br>',
    fC1L3: '<b>Ctrl + Ratón:</b> Rectángulos.<br>',
    fC1L4: '<b>Tab + Ratón:</b> Elipses.<br>',
    fC1L5: '<b>Tecla T:</b> Activar modo Texto.<br><br>',
    fColors: '<h3 style="margin:0 0 10px 0; border-bottom: 1px solid #eee; padding-bottom:5px;">Colores y Estilo</h3>',
    fColL1: '<b>Teclas:</b> R (rojo), G (verde), B (azul), Y (amarillo), O (naranja), P (rosa).<br>',
    fColL2: '<b>Rueda ratón:</b> Cambiar grosor del trazo.<br><br>',
    fEdit: '<h3 style="margin:0 0 10px 0; border-bottom: 1px solid #eee; padding-bottom:5px;">Edición</h3>',
    fEdL1: '<b>Alt + Ratón:</b> Borrador (Elimina elemento al hacer clic/arrastrar).<br>',
    fEdL2: '<b>Tecla Z:</b> Deshacer último trazo.<br>',
    fEdL3: '<b>Tecla E:</b> Borrar todo.<br>',
    fEdL4: '<b>W / K:</b> Fondo Blanco / Negro (Pizarrón).',
    fC2Title: 'Captura de Pantalla (Alt + 2)',
    fC2L1: '<b>Acción:</b> Arrastra para seleccionar un área de la pantalla.<br>',
    fC2L2: '<b>Resultado:</b> Al soltar, se guarda en <i>Imágenes/mis_capturas</i> y se copia al portapapeles.<br>',
    fC2L3: '<b>Limpia:</b> Si ocultas el contenido antes (Doble ESC), la captura saldrá sin tus dibujos.',
    fC3Title: 'Temporizador (Alt + 3)',
    fC3L1: '<b>Ajustar tiempo:</b> Rueda del ratón o Teclas de Flecha.<br>',
    fC3L2: '<b>Ajustar tamaño:</b> Teclas + y - para agrandar o achicar el reloj.<br>',
    fC3L3: '<b>Finalizar:</b> Tecla Escape para cerrar el temporizador.',
    fC4Title: 'Grabación Profesional (Alt + 4)',
    fC4L1: '<b>Modo Video:</b> Captura pantalla y audio mezclado (MP4).<br>',
    fC4L2: '<b>Modo Solo Audio:</b> Genera archivos .mp3 de alta fidelidad.<br><br>',
    fC4L3: '<b>Novedades:</b><br>',
    fC4L4: '• <b>Mezclador Nativo:</b> Graba audio del sistema y micrófono sin retardo.<br>',
    fC4L5: '• <b>Auto-Explorar:</b> Al terminar, se abre la carpeta y se selecciona tu archivo.<br>',
    fC4L6: '• <b>Sin Permisos:</b> Captura de audio directa (bypass de sistema).<br><br>',
    fC4L7: '<b>Ubicación:</b><br>',
    fC4L8: '• Videos: <i>Videos/Zume Videos</i><br>',
    fC4L9: '• Audios: <i>Música/Zume Audios</i>',
    fC5Title: 'Reconocimiento OCR (Alt + 5)',
    fC5L1: '<b>Acción:</b> Selecciona un área con texto en la pantalla.<br>',
    fC5L2: '<b>Resultado:</b> Zume extraerá el texto de la imagen de forma nativa.<br>',
    fC5L3: '<b>Portapapeles:</b> El texto se copia automáticamente listo para pegar en cualquier app.',
    fC6Title: 'Dictado por Voz (Alt + 6)',
    fC6L1: '<b>Acción:</b> Coloca el cursor de escritura en cualquier aplicación (ej. Word).<br>',
    fC6L2: '<b>Resultado:</b> Presiona Alt+6 para iniciar el dictado por voz de Windows.<br>',
    fC6L3: '<b>Escritura:</b> Empieza a hablar y Windows escribirá automáticamente tu voz en el foco activo.',
    fOTitle1: 'Zoom en Vivo y Paneo',
    fOL1: '<b>Alt + Rueda:</b> Activar zoom y ajustar nivel.<br>',
    fOL2: '<b>Desplazamiento:</b> Mueve el ratón a los bordes para panear la vista ampliada.<br><br>',
    fOTitle2: '<h3 style="margin:0 0 10px 0; border-bottom: 1px solid #eee; padding-bottom:5px;">Objetos e Imágenes</h3>',
    fOL3: '<b>Ctrl + V:</b> Pegar imagen desde el portapapeles.<br>',
    fOL4: '<b>Arrastrar:</b> Mueve textos o imágenes pegadas.<br>',
    fOL5: '<b>Esquinas:</b> Redimensiona objetos manteniendo proporción.<br><br>',
    fOTitle3: '<h3 style="margin:0 0 10px 0; border-bottom: 1px solid #eee; padding-bottom:5px;">Visibilidad y Salida</h3>',
    fOL6: '<b>Doble ESC:</b> Ocultar/Mostrar todo el contenido rápidamente.<br>',
    fOL7: '<b>Enter / ESC:</b> Salir de modos activos o cancelar edición.',
    fGotIt: '¡Genial!',
    ocrLoading: '⏳ Reconociendo texto...',
    ocrCopied: '📋 Texto copiado al portapapeles',
    dictating: '🎤 Dictando... (Alt+6 para detener)',
    dictatingOff: '✅ Dictado detenido'
  },
  en: {
    zoom: 'Zoom',
    highlighter: 'HIGHLIGHTER',
    pen: 'PEN',
    color: 'Color',
    thickness: 'Thickness',
    writing: 'Typing...',
    copied: '📸 Saved in <b>Pictures/mis_capturas</b><br>📋 Ready to paste in any app',
    errorCopy: '❌ Error copying',
    errorSave: '❌ Error saving',
    errorPaste: '❌ Error pasting image',
    hideHint: 'Press ESC again to hide',
    noSources: '⚠️ No capture sources selected.',
    audioSaved: '✅ Audio recording saved successfully in Music/Zume Audios',
    videoSaving: '💾 Processing and saving video...',
    videoSaved: '✅ Recording saved successfully!',
    errorRecord: '❌ Error saving recording:',
    error: '❌ Error:',
    clipboardCopied: '📋 Copied to clipboard',
    recRegion: 'Record Zone',
    recRegionDesc: 'Select the area to record',
    recRegionBtn: 'Draw Zone',
    recRegionClear: 'Remove zone (full screen)',
    recPreset169: 'Horizontal (16:9)',
    recPreset916: 'Vertical (9:16)',
    recPreset11: 'Square (1:1)',
    recPresetFree: 'Free',
    recRegionActive: '✅ Zone active',
    recTitleScreen: 'Screen Recording',
    recTitleAudio: 'Audio Recorder',
    camVideo: 'Camera and Video',
    captureScreen: 'Capture Main Screen',
    audioConfig: 'Audio Configuration',
    sysAudio: 'System Audio (PC)',
    micAudio: 'Record with microphone',
    defaultMic: 'Default Microphone',
    micLabel: 'Microphone',
    onlyAudio: 'Record audio only',
    onlyAudioDesc: 'High fidelity .mp3 file',
    btnCancel: 'Cancel',
    btnStart: 'Start',
    btnRecordAudio: 'Record Audio',
    creditsBtn: 'Awesome!',
    tabOthers: 'Others',
    fC1Title: 'Annotation Mode (Alt + 1)',
    fC1L1: '<b>Left Click:</b> Free drawing.<br>',
    fC1L2: '<b>Shift + Click:</b> Precise arrows.<br>',
    fC1L3: '<b>Ctrl + Click:</b> Rectangles.<br>',
    fC1L4: '<b>Tab + Click:</b> Ellipses.<br>',
    fC1L5: '<b>T Key:</b> Toggle Text mode.<br><br>',
    fColors: '<h3 style="margin:0 0 10px 0; border-bottom: 1px solid #eee; padding-bottom:5px;">Colors & Style</h3>',
    fColL1: '<b>Keys:</b> R (red), G (green), B (blue), Y (yellow), O (orange), P (pink).<br>',
    fColL2: '<b>Mouse wheel:</b> Change stroke thickness.<br><br>',
    fEdit: '<h3 style="margin:0 0 10px 0; border-bottom: 1px solid #eee; padding-bottom:5px;">Editing</h3>',
    fEdL1: '<b>Alt + Click:</b> Eraser (Removes element on click/drag).<br>',
    fEdL2: '<b>Z Key:</b> Undo last stroke.<br>',
    fEdL3: '<b>E Key:</b> Erase all.<br>',
    fEdL4: '<b>W / K:</b> White / Black background (Whiteboard).',
    fC2Title: 'Screenshot (Alt + 2)',
    fC2L1: '<b>Action:</b> Drag to select a screen area.<br>',
    fC2L2: '<b>Result:</b> On release, saved to <i>Pictures/mis_capturas</i> and copied to clipboard.<br>',
    fC2L3: '<b>Clean:</b> If you hide content first (Double ESC), the capture will be clean without drawings.',
    fC3Title: 'Timer (Alt + 3)',
    fC3L1: '<b>Adjust time:</b> Mouse wheel or Arrow Keys.<br>',
    fC3L2: '<b>Adjust size:</b> + and - keys to scale the clock.<br>',
    fC3L3: '<b>Finish:</b> Escape key to close the timer.',
    fC4Title: 'Pro Recording (Alt + 4)',
    fC4L1: '<b>Video Mode:</b> Captures screen and mixed audio (MP4).<br>',
    fC4L2: '<b>Audio Only Mode:</b> Generates high fidelity .mp3 files.<br><br>',
    fC4L3: '<b>Features:</b><br>',
    fC4L4: '• <b>Native Mixer:</b> Records system audio and mic with zero delay.<br>',
    fC4L5: '• <b>Auto-Explore:</b> On finish, opens the folder and selects your file.<br>',
    fC4L6: '• <b>No Permissions:</b> Direct audio capture (system bypass).<br><br>',
    fC4L7: '<b>Location:</b><br>',
    fC4L8: '• Videos: <i>Videos/Zume Videos</i><br>',
    fC4L9: '• Audios: <i>Music/Zume Audios</i>',
    fC5Title: 'OCR Recognition (Alt + 5)',
    fC5L1: '<b>Action:</b> Select an area with text on the screen.<br>',
    fC5L2: '<b>Result:</b> Zume will extract the text from the image natively.<br>',
    fC5L3: '<b>Clipboard:</b> The text is automatically copied, ready to paste in any app.',
    fC6Title: 'Voice Dictation (Alt + 6)',
    fC6L1: '<b>Action:</b> Focus the typing cursor inside any application (e.g. Word).<br>',
    fC6L2: '<b>Result:</b> Press Alt+6 to start native Windows voice typing.<br>',
    fC6L3: '<b>Typing:</b> Start speaking, and Windows will automatically write your voice at the active cursor.',
    fOTitle1: 'Live Zoom & Panning',
    fOL1: '<b>Alt + Wheel:</b> Activate zoom and adjust level.<br>',
    fOL2: '<b>Panning:</b> Move mouse to edges to pan the zoomed view.<br><br>',
    fOTitle2: '<h3 style="margin:0 0 10px 0; border-bottom: 1px solid #eee; padding-bottom:5px;">Objects & Images</h3>',
    fOL3: '<b>Ctrl + V:</b> Paste image from clipboard.<br>',
    fOL4: '<b>Drag:</b> Move pasted images or text.<br>',
    fOL5: '<b>Corners:</b> Resize objects maintaining ratio.<br><br>',
    fOTitle3: '<h3 style="margin:0 0 10px 0; border-bottom: 1px solid #eee; padding-bottom:5px;">Visibility & Exit</h3>',
    fOL6: '<b>Double ESC:</b> Quickly Hide/Show all content.<br>',
    fOL7: '<b>Enter / ESC:</b> Exit active modes or cancel edit.',
    fGotIt: 'Got it',
    ocrLoading: '⏳ Recognizing text...',
    ocrCopied: '📋 Text copied to clipboard',
    dictating: '🎤 Dictating... (Alt+6 to stop)',
    dictatingOff: '✅ Dictation stopped'
  }
};
export function t(key: keyof typeof translations['es']): string { return translations[currentLang][key]; }

listen<string>('set-lang', async e => {
  currentLang = e.payload as 'es' | 'en';
  await invoke('update_invisible_tray', { isVisible: isAppVisible, lang: currentLang });
  await invoke('update_tray_lang', { lang: currentLang });
  render();
  
  if (document.getElementById('features-dialog')) {
    document.getElementById('features-dialog')!.remove();
    showFeatures();
  }
  if (document.getElementById('credits-dialog')) {
    document.getElementById('credits-dialog')!.remove();
    showCredits();
  }
  if (document.getElementById('rec-dialog')) {
    document.getElementById('rec-dialog')!.remove();
    showRecordingDialog();
  }
});

// ── Types ─────────────────────────────────────────────────────────────────────
interface Point { x: number; y: number }
interface Stroke {
  points: [number, number][];
  color: string; thickness: number;
  tool: string; end?: [number, number];
  text?: string; highlight: boolean;
}
interface TextObject {
  id: string; x: number; y: number;
  content: string; color: string; thickness: number;
  alignment: 'left' | 'right';
}
interface PastedImage {
  id: string; x: number; y: number;
  w: number; h: number;
  img: HTMLImageElement;
}
interface DrawState {
  is_drawing: boolean; color: string; thickness: number;
  is_highlight: boolean; tool: string;
  strokes: Stroke[]; background: string;
}
interface ZoomInfo { active: boolean; level: number; x: number; y: number }

// ── Canvas ────────────────────────────────────────────────────────────────────
const canvas = document.getElementById('app-canvas') as HTMLCanvasElement;
const ctx = canvas.getContext('2d')!;

let appState: DrawState = {
  is_drawing: false,
  is_highlight: false,
  tool: 'pen',
  color: 'red',
  thickness: 2.0,
  background: 'transparent',
  strokes: []
};

let pastedImages: PastedImage[] = [];
let selectedImageId: string | null = null;
let isDraggingImage = false;
let isResizingImage = false;

let texts: TextObject[] = [];
let selectedTextId: string | null = null;
let isDraggingText = false;
let isResizingText = false;
let resizeHandle: number | null = null; 
let dragOffset = { x: 0, y: 0 };

interface UndoAction { type: 'stroke' | 'text' | 'image'; item: any; }
let undoneActions: UndoAction[] = [];
let textUndoStack: string[] = [];
let textRedoStack: string[] = [];

let lastClickTime = 0;
let initialResizeState: { thickness: number, x: number, y: number, w: number, h: number } | null = null;

let isAppVisible = true;

let draw = appState;
let zoom: ZoomInfo = { active: false, level: 1.0, x: 0, y: 0 };

let currentStroke: Stroke | null = null;
let mouseDown = false;
let shapeStart: Point | null = null;
let textMode = false;
let textBuffer = '';
let textPos: { x: number, y: number } | null = null;
let textAlign: 'left' | 'right' = 'left';
let lastEscTime = 0;
let mousePos = { x: 0, y: 0 };
let snipMode = false;
let snipStart: Point | null = null;
let snipEnd: Point | null = null;

let ocrMode = false;
let ocrStart: Point | null = null;
let ocrEnd: Point | null = null;
let isOcrLoading = false;

// ── Dictation state ──────────────────────────────────────────────────────────
/** True while Voice Typing is active (toggled by Alt+6). */
let isDictating = false;
/** Animation frame counter for the pulsing mic indicator. */
let dictatingPulse = 0;
/** Web Speech API recognition instance. */
let speechRecognition: any = null;

// ── Region recording state ──────────────────────────────────────────────────
interface RecRegion { x: number; y: number; w: number; h: number; }
let recRegion: RecRegion | null = null;         // null = full screen
let recRegionMode = false;                       // drawing-selection active
let recRegionStart: Point | null = null;
let recRegionEnd: Point | null = null;
let recRegionPreset: '16:9' | '9:16' | '1:1' | 'free' = 'free';

let isDraggingRegion = false;
let regionDragOffset: Point | null = null;

function isInsideRegion(x: number, y: number): boolean {
  if (!recRegion || recRegionMode) return false;
  return x >= recRegion.x && x <= recRegion.x + recRegion.w && 
         y >= recRegion.y && y <= recRegion.y + recRegion.h;
}
let cursorIndex = 0;
let shiftPressedTime = 0;
let mouseUsedWithShift = false;

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  render();
}
window.addEventListener('resize', resize);
resize();

// ── Colors ────────────────────────────────────────────────────────────────────
const COLORS: Record<string, string> = {
  red: '#FF0000', green: '#00FF00', blue: '#0084ffff',
  yellow: '#FFFF00', orange: '#FF6600', pink: '#FF00FF',
  white: '#FFFFFF', black: '#000000',
};
function cssColor(name: string) { return COLORS[name] ?? '#FF0000'; }

// ── Render ────────────────────────────────────────────────────────────────────
function renderStroke(s: Stroke) {
  ctx.save();
  ctx.strokeStyle = cssColor(s.color);
  ctx.lineWidth = s.thickness;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (s.highlight) { ctx.globalAlpha = 0.35; ctx.lineWidth = s.thickness * 4; }

  if (s.tool === 'pen' || s.tool === 'highlighter') {
    if (s.points.length < 2) { ctx.restore(); return; }
    ctx.beginPath();
    ctx.moveTo(s.points[0][0], s.points[0][1]);
    for (const [x, y] of s.points.slice(1)) ctx.lineTo(x, y);
    ctx.stroke();
  } else if (s.end) {
    const [x1, y1] = s.points[0];
    const [x2, y2] = s.end;
    ctx.beginPath();
    if (s.tool === 'line') {
      ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    } else if (s.tool === 'rect') {
      ctx.strokeRect(x1, y1, x2 - x1, y2 - y1);
    } else if (s.tool === 'ellipse') {
      ctx.ellipse((x1+x2)/2, (y1+y2)/2, Math.abs(x2-x1)/2, Math.abs(y2-y1)/2, 0, 0, Math.PI*2);
      ctx.stroke();
    } else if (s.tool === 'arrow') {
      const dx = x2 - x1, dy = y2 - y1;
      const angle = Math.atan2(dy, dx);
      const headLen = Math.max(s.thickness * 5, 20);
      const headAngle = Math.PI / 6; // Sharper 30 degree angle
      
      ctx.save();
      ctx.lineCap = 'butt'; // Stem shouldn't poke through the head
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      // Stop the line slightly before the tip to ensure the head covers it perfectly
      const lineEndX = x2 - (s.thickness * 1.5) * Math.cos(angle);
      const lineEndY = y2 - (s.thickness * 1.5) * Math.sin(angle);
      ctx.lineTo(lineEndX, lineEndY);
      ctx.stroke();
      ctx.restore();
      
      ctx.save();
      ctx.fillStyle = cssColor(s.color);
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - headLen * Math.cos(angle - headAngle), y2 - headLen * Math.sin(angle - headAngle));
      ctx.lineTo(x2 - headLen * Math.cos(angle + headAngle), y2 - headLen * Math.sin(angle + headAngle));
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  } else if (s.tool === 'text' && s.text && s.points[0]) {
    const fontSize = s.thickness * 6;
    ctx.font = `${fontSize}px sans-serif`;
    const isRight = s.highlight; // we used highlight for right align
    ctx.textAlign = isRight ? 'right' : 'left';
    
    const lines = s.text.split('\n');
    const lh = fontSize * 1.2;
    
    // Draw background box
    ctx.save();
    let maxW = 0;
    lines.forEach(l => maxW = Math.max(maxW, ctx.measureText(l).width));
    const boxW = maxW + 20;
    const boxH = lines.length * lh + 10;
    const bx = isRight ? s.points[0][0] - boxW + 10 : s.points[0][0] - 10;
    const by = s.points[0][1] - fontSize;
    
    ctx.fillStyle = 'rgba(0,0,0,0.4)';
    ctx.roundRect(bx, by, boxW, boxH, 5);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = cssColor(s.color);
    lines.forEach((line, i) => {
      ctx.fillText(line, s.points[0][0], s.points[0][1] + i * lh);
    });
  }
  ctx.restore();
}

function render() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (isAppVisible && !ocrMode && !isOcrLoading) {
    // Background
    if (draw.background === 'white') {
      ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    } else if (draw.background === 'black') {
      ctx.fillStyle = '#000000'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    // Persistent Image Objects (Draw these first so strokes are on top)
    for (const imgObj of pastedImages) {
      ctx.save();
      ctx.drawImage(imgObj.img, imgObj.x, imgObj.y, imgObj.w, imgObj.h);
      
      if (imgObj.id === selectedImageId) {
        ctx.strokeStyle = '#60a5fa';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        ctx.strokeRect(imgObj.x, imgObj.y, imgObj.w, imgObj.h);
        
        // Handles
        ctx.setLineDash([]);
        ctx.fillStyle = '#fff';
        const hs = 10;
        const hds = [[imgObj.x, imgObj.y], [imgObj.x + imgObj.w, imgObj.y], [imgObj.x, imgObj.y + imgObj.h], [imgObj.x + imgObj.w, imgObj.y + imgObj.h]];
        for (const [hx, hy] of hds) {
          ctx.fillRect(hx - hs/2, hy - hs/2, hs, hs);
          ctx.strokeRect(hx - hs/2, hy - hs/2, hs, hs);
        }
      }
      ctx.restore();
    }

    for (const s of draw.strokes) renderStroke(s);
    if (currentStroke) renderStroke(currentStroke);

    // Persistent Text Objects
    for (const t of texts) {
      ctx.save();
      const fontSize = t.thickness * 6;
      ctx.font = `${fontSize}px sans-serif`;
      ctx.fillStyle = cssColor(t.color);
      ctx.textAlign = t.alignment;
      
      const lines = t.content.split('\n');
      const lh = fontSize * 1.2;
      let maxW = 0;
      lines.forEach(l => maxW = Math.max(maxW, ctx.measureText(l).width));
      const bx = t.alignment === 'right' ? t.x - maxW - 10 : t.x - 10;
      const by = t.y - fontSize;
      const bw = maxW + 20;
      const bh = lines.length * lh + 10;

      // Fully opaque dark background to prevent Webview2/DWM transparent window smearing artifacts on Windows
      ctx.fillStyle = '#1a1a1a';
      ctx.roundRect(bx, by, bw, bh, 5);
      ctx.fill();

      if (t.id === selectedTextId) {
        ctx.save();
        ctx.strokeStyle = '#60a5fa';
        ctx.lineWidth = 1;
        ctx.setLineDash([5, 5]);
        ctx.strokeRect(bx, by, bw, bh);
        
        // Draw handles
        ctx.setLineDash([]);
        ctx.fillStyle = '#fff';
        const hs = 8; // handle size
        const handles = [
          [bx, by], [bx + bw, by], [bx, by + bh], [bx + bw, by + bh]
        ];
        for (const [hx, hy] of handles) {
          ctx.fillRect(hx - hs/2, hy - hs/2, hs, hs);
          ctx.strokeRect(hx - hs/2, hy - hs/2, hs, hs);
        }
        ctx.restore();
      }

      ctx.fillStyle = cssColor(t.color);
      lines.forEach((line, i) => {
        ctx.fillText(line, t.x, t.y + i * lh);
      });
      ctx.restore();
    }
  }

  // Custom cursor dot for drawing mode
  if (draw.is_drawing && !snipMode && !ocrMode && !textMode && !isDraggingRegion) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(mousePos.x, mousePos.y, draw.thickness / 2 + 2, 0, Math.PI * 2);
    ctx.fillStyle = cssColor(draw.color);
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
  }

  // Region recording selection overlay
  if (recRegionMode) {
    ctx.save();
    const rx1 = recRegionStart && recRegionEnd ? Math.min(recRegionStart.x, recRegionEnd.x) : 0;
    const ry1 = recRegionStart && recRegionEnd ? Math.min(recRegionStart.y, recRegionEnd.y) : 0;
    let rw  = recRegionStart && recRegionEnd ? Math.abs(recRegionEnd.x - recRegionStart.x) : 0;
    let rh  = recRegionStart && recRegionEnd ? Math.abs(recRegionEnd.y - recRegionStart.y) : 0;
    // Enforce aspect ratio preview
    if (recRegionPreset === '16:9' && rw > 0) rh = Math.round(rw * 9 / 16);
    else if (recRegionPreset === '9:16' && rh > 0) rw = Math.round(rh * 9 / 16);
    else if (recRegionPreset === '1:1') { const s = Math.min(rw, rh); rw = s; rh = s; }

    if (rw > 0 && rh > 0) {
      ctx.beginPath();
      ctx.rect(0, 0, canvas.width, canvas.height);
      ctx.rect(rx1, ry1, rw, rh);
      ctx.fillStyle = 'rgba(0,0,0,0.4)';
      ctx.fill('evenodd');
      ctx.setLineDash([6, 4]);
      ctx.strokeStyle = '#22c55e';
      ctx.lineWidth = 2;
      ctx.strokeRect(rx1, ry1, rw, rh);
      // Size label
      ctx.setLineDash([]);
      ctx.fillStyle = '#22c55e';
      ctx.font = 'bold 13px "Segoe UI", sans-serif';
      ctx.fillText(`${rw}×${rh}`, rx1 + 6, ry1 + 18);
    } else {
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    // Show zone outline for already-set recRegion
    if (recRegion && !recRegionStart) {
      ctx.setLineDash([6, 4]);
      ctx.strokeStyle = '#22c55e';
      ctx.lineWidth = 2;
      ctx.strokeRect(recRegion.x, recRegion.y, recRegion.w, recRegion.h);
    }
    ctx.restore();
  }

  // Snip selection
  if (snipMode) {
    ctx.save();
    if (snipStart && snipEnd) {
      const x = Math.min(snipStart.x, snipEnd.x);
      const y = Math.min(snipStart.y, snipEnd.y);
      const w = Math.abs(snipEnd.x - snipStart.x);
      const h = Math.abs(snipEnd.y - snipStart.y);

      // Dim background WITH a hole for the selection (avoids erasing drawings)
      ctx.beginPath();
      ctx.rect(0, 0, canvas.width, canvas.height);
      ctx.rect(x, y, w, h);
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.fill('evenodd');
      
      // Dashed border
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, w, h);
    } else {
      // Dim entire background if no selection yet
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    ctx.restore();
  }

  // OCR selection
  if (ocrMode) {
    ctx.save();
    if (ocrStart && ocrEnd) {
      const x = Math.min(ocrStart.x, ocrEnd.x);
      const y = Math.min(ocrStart.y, ocrEnd.y);
      const w = Math.abs(ocrEnd.x - ocrStart.x);
      const h = Math.abs(ocrEnd.y - ocrStart.y);

      // Dim background WITH a hole for the selection
      ctx.beginPath();
      ctx.rect(0, 0, canvas.width, canvas.height);
      ctx.rect(x, y, w, h);
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.fill('evenodd');
      
      // Dashed border (Blue for OCR to distinguish from Snip)
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = '#60a5fa';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, w, h);
    } else {
      // Dim entire background if no selection yet
      ctx.fillStyle = 'rgba(0,0,0,0.3)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    ctx.restore();
  }



  // Dibuja el marco de grabación.
  // IMPORTANTE: El marco se dibuja HACIA AFUERA del área de grabación real.
  // Esto garantiza que la línea nunca se grabe en el video.
  // Al arrastrar, el marco se expande (buffer anti-latencia) para evitar que
  // la latencia del movimiento cuele la línea en la captura de la pantalla.
  if (recRegion && !recRegionMode && isRecording) {
    ctx.save();
    const { x: rx, y: ry, w: rw, h: rh } = recRegion;
    
    const padding = isDraggingRegion ? 40 : 3; // 3px afuera en reposo, 40px afuera al mover
    
    ctx.setLineDash([6, 6]);
    ctx.strokeStyle = 'rgba(34, 197, 94, 0.9)'; // Verde brillante
    ctx.lineWidth = 2;
    // El trazo se dibuja en el centro, por lo que padding de 3 + lineWidth 2 asegura que el borde interno 
    // está a 2px de distancia del área de grabación real (rx).
    ctx.strokeRect(rx - padding, ry - padding, rw + padding * 2, rh + padding * 2);
    ctx.setLineDash([]);
    
    ctx.restore();
  }

  // Text mode preview/input
  if (textMode) {
    ctx.save();
    const fontSize = draw.thickness * 6;
    ctx.font = `${fontSize}px sans-serif`;
    ctx.fillStyle = cssColor(draw.color);
    ctx.textAlign = textAlign;
    
    if (textPos) {
      // Typing mode with interactive cursor and background box
      const lines = textBuffer.split('\n');
      const lh = fontSize * 1.2;
      
      ctx.save();
      let maxW = 0;
      lines.forEach(l => maxW = Math.max(maxW, ctx.measureText(l).width));
      const boxW = maxW + 20;
      const boxH = lines.length * lh + 10;
      const bx = textAlign === 'right' ? textPos.x - boxW + 10 : textPos.x - 10;
      const by = textPos.y - fontSize;
      ctx.fillStyle = 'rgba(15, 15, 15, 0.16)';
      ctx.roundRect(bx, by, boxW, boxH, 5);
      ctx.fill();
      ctx.restore();

      let runningIndex = 0;
      lines.forEach((line, i) => {
        const y = textPos.y + i * lh;
        ctx.fillText(line, textPos.x, y);
        
        // Draw cursor if it's on this line
        const lineLen = line.length;
        if (cursorIndex >= runningIndex && cursorIndex <= runningIndex + lineLen) {
          const col = cursorIndex - runningIndex;
          const before = line.slice(0, col);
          const offset = ctx.measureText(before).width;
          const cx = textAlign === 'right' ? textPos.x - offset : textPos.x + offset;
          ctx.beginPath();
          ctx.strokeStyle = cssColor(draw.color);
          ctx.lineWidth = Math.max(2, fontSize * 0.05);
          ctx.moveTo(cx, y - fontSize * 0.8);
          ctx.lineTo(cx, y + fontSize * 0.2);
          ctx.stroke();
        }
        runningIndex += lineLen + 1; // +1 for the newline
      });
    }
    ctx.restore();
  }

  drawHUD();
}

function drawHUD() {
  const screenW = canvas.width;
  const lines: string[] = [];
  
  if (draw.is_drawing || zoom.active) {
    if (zoom.active) {
      lines.push(`🔍 ${t('zoom')}: x${zoom.level.toFixed(2)}`);
    }
    if (draw.is_drawing) {
      const mode = draw.is_highlight ? t('highlighter') : t('pen');
      const toolName = draw.tool === 'highlighter' ? t('highlighter') : t('pen');
      lines.push(`✏️ ${toolName.toUpperCase()} [${mode}]`);
      lines.push(`${t('color')}: ${draw.color}`);
      lines.push(`${t('thickness')}: ${draw.thickness.toFixed(0)}`);
    }
    if (textMode) lines.push(`📝 ${t('writing')}`);
  }
  
  if (isOcrLoading) lines.push(t('ocrLoading'));
  if (isDictating) {
    dictatingPulse++;
    // Pulsing mic: alternates every ~30 frames at 60fps
    const micIcon = (dictatingPulse % 60) < 30 ? '🎤' : '🔴';
    lines.push(`${micIcon} ${t('dictating')}`);
  }

  if (lines.length === 0) return;

  const text = lines.join('  |  ');
  ctx.save();
  ctx.font = 'bold 12px "Segoe UI", Tahoma, sans-serif';
  ctx.textBaseline = 'middle';
  const textMetrics = ctx.measureText(text);
  const textW = textMetrics.width;
  const boxW = textW + 40;
  const boxX = (screenW - boxW) / 2;
  const boxH = 30; // Compact height
  
  // Background: Subtle Semi-transparent Glass, flush with the top
  ctx.fillStyle = 'rgba(15, 15, 15, 0.45)';
  ctx.beginPath();
  // Round only the bottom corners [top-left, top-right, bottom-right, bottom-left]
  // Note: Canvas roundRect corner array is [tl, tr, br, bl]
  ctx.roundRect(boxX, 0, boxW, boxH, [0, 0, 10, 10]);
  ctx.fill();
  
  // Subtle bottom border only
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(boxX, boxH);
  ctx.lineTo(boxX + boxW, boxH);
  ctx.stroke();

  // Text perfectly centered in the 30px bar
  ctx.fillStyle = '#ffffff';
  ctx.shadowColor = 'rgba(216, 9, 9, 0.5)';
  ctx.shadowBlur = 4;
  ctx.fillText(text, boxX + 20, boxH / 2);
  ctx.restore();
}

// ── Tauri listeners ───────────────────────────────────────────────────────────
listen<DrawState>('draw-changed', async e => { 
  draw = e.payload; 
  canvas.style.cursor = draw.is_drawing ? 'none' : 'default';
  
  if (draw.is_drawing) {
    if (!isAppVisible) {
      isAppVisible = true;
      await invoke('update_invisible_tray', { isVisible: true, lang: currentLang });
    }
    await appWindow.show();
    await appWindow.setFocus();
  } else if (isRecording) {
    // Hide again if we finished drawing but are still recording
    await appWindow.hide();
  }
  
  render(); 
});
listen<ZoomInfo>('zoom-changed', async e => { 
  zoom = e.payload; 
  if (zoom.active && !isAppVisible) {
    isAppVisible = true;
    await invoke('update_invisible_tray', { isVisible: true, lang: currentLang });
  }
  render(); 
});
listen('snip-start', async () => {
  snipMode = true;
  snipStart = null;
  snipEnd = null;
  if (!isAppVisible) {
    isAppVisible = true;
    await invoke('update_invisible_tray', { isVisible: true, lang: currentLang });
  }
  await appWindow.show();
  await appWindow.setFocus();
  await appWindow.setIgnoreCursorEvents(false);
  canvas.style.cursor = 'crosshair';
  render();
});
listen('ocr-start', async () => {
  ocrMode = true;
  ocrStart = null;
  ocrEnd = null;
  if (!isAppVisible) {
    isAppVisible = true;
    await invoke('update_invisible_tray', { isVisible: true, lang: currentLang });
  }
  await appWindow.show();
  await appWindow.setFocus();
  await appWindow.setIgnoreCursorEvents(false);
  canvas.style.cursor = 'crosshair';
  render();
});
listen('show-timer', async () => {
  await appWindow.show();
  await appWindow.setFocus();
  showTimer();
});
listen('show-credits', async () => {
  await appWindow.show();
  await appWindow.setFocus();
  showCredits();
});
listen('show-features', async () => {
  await appWindow.show();
  await appWindow.setFocus();
  showFeatures();
});
listen('record-toggle', async () => {
  if (isRecording) {
    stopRecording();
  } else {
    // We must show the window to allow user to interact with the recording dialog
    await appWindow.show();
    await appWindow.setFocus();
    showRecordingDialog();
  }
});

async function triggerDictationFlow() {
  // ── Toggle OFF ──────────────────────────────────────────────────────────────
  if (isDictating) {
    isDictating = false;
    dictatingPulse = 0;
    if (speechRecognition) {
      speechRecognition.stop();
    }
    showToast(t('dictatingOff'));
    render();
    return;
  }

  // ── Prepare: clear all other active modes ───────────────────────────────────
  if (draw.is_drawing) await invoke('draw_toggle');
  if (zoom.active)     await invoke('zoom_toggle');
  if (snipMode) { snipMode = false; snipStart = null; snipEnd = null; }
  if (ocrMode)  { ocrMode  = false; ocrStart  = null; ocrEnd  = null; }

  canvas.style.cursor = 'default';

  // Pass cursor events through so the target app can receive focus
  await appWindow.setIgnoreCursorEvents(true);

  // ── Toggle ON ───────────────────────────────────────────────────────────────
  isDictating = true;
  dictatingPulse = 0;
  requestAnimationFrame(dictatingAnimLoop); // start pulsing mic animation

  if (!speechRecognition) {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      showToast('⚠️ El reconocimiento de voz no está soportado en este sistema.');
      isDictating = false;
      return;
    }
    speechRecognition = new SpeechRecognition();
    speechRecognition.continuous = true;
    speechRecognition.interimResults = true; // We want fast results
    
    // Track what we've already typed to only type new words
    let lastTypedTranscript = '';

    speechRecognition.onresult = async (event: any) => {
      let finalTranscript = '';
      let interimTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        } else {
          interimTranscript += event.results[i][0].transcript;
        }
      }

      // If we have a final result, type it out immediately
      if (finalTranscript.length > 0) {
        let toType = finalTranscript;
        // If we previously typed interim results, we would normally have to send backspaces
        // to overwrite them. To keep things extremely fast and simple without cursor logic
        // issues in arbitrary apps, we'll only type the FINAL results as they arrive.
        await invoke('type_text', { text: toType + ' ' });
      }
    };

    speechRecognition.onerror = (event: any) => {
      console.error('Dictation error:', event.error);
      if (event.error === 'not-allowed') {
        showToast('⚠️ Permiso de micrófono denegado. Revisa la configuración de privacidad.');
        isDictating = false;
      }
    };

    speechRecognition.onend = () => {
      if (isDictating) {
        // Automatically restart if it stops unexpectedly while still toggled ON
        speechRecognition.start();
      }
    };
  }

  // Set language dynamically
  speechRecognition.lang = currentLang === 'es' ? 'es-ES' : 'en-US';

  try {
    speechRecognition.start();
  } catch (err) {
    console.error('Dictation start error:', err);
  }
}

listen('dictation-trigger', triggerDictationFlow);

async function toggleAppVisibility() {
  isAppVisible = !isAppVisible;
  
  if (isAppVisible) {
    await appWindow.show();
    await appWindow.setFocus();
    if (!draw.is_drawing && !zoom.active && !snipMode) {
       await appWindow.setIgnoreCursorEvents(true);
    } else {
       await appWindow.setIgnoreCursorEvents(false);
    }
  } else {
    // Exit all active modes cleanly before hiding to avoid ghost interactions
    if (draw.is_drawing) await invoke('draw_toggle');
    if (zoom.active) await invoke('zoom_toggle');
    if (textMode) {
      textMode = false;
      textBuffer = '';
      textPos = null;
    }
    if (snipMode) {
      snipMode = false;
      snipStart = null;
      snipEnd = null;
    }
    if (ocrMode) {
      ocrMode = false;
      ocrStart = null;
      ocrEnd = null;
    }
    selectedTextId = null;
    isDraggingText = false;
    isResizingText = false;
    
    await appWindow.setIgnoreCursorEvents(true);
    await appWindow.hide();
  }
  
  await invoke('update_invisible_tray', { isVisible: isAppVisible, lang: currentLang });
  render();
}

listen('modo-invisible', toggleAppVisibility);

// ── Mouse ─────────────────────────────────────────────────────────────────────
function eraseAt(x: number, y: number) {
  const hitRadius = 15;
  let erased = false;
  
  for (let i = texts.length - 1; i >= 0; i--) {
    const t = texts[i];
    const fontSize = t.thickness * 6;
    ctx.save();
    ctx.font = `${fontSize}px sans-serif`;
    const lines = t.content.split('\n');
    const lh = fontSize * 1.2;
    let maxW = 0;
    lines.forEach(l => maxW = Math.max(maxW, ctx.measureText(l).width));
    ctx.restore();
    const bx = t.alignment === 'right' ? t.x - maxW - 10 : t.x - 10;
    const by = t.y - fontSize;
    const bw = maxW + 20;
    const bh = lines.length * lh + 10;
    if (x >= bx && x <= bx + bw && y >= by && y <= by + bh) {
      texts.splice(i, 1);
      erased = true;
      break;
    }
  }

  if (!erased) {
    for (let i = pastedImages.length - 1; i >= 0; i--) {
      const img = pastedImages[i];
      if (x >= img.x && x <= img.x + img.w && y >= img.y && y <= img.y + img.h) {
        pastedImages.splice(i, 1);
        erased = true;
        break;
      }
    }
  }

  if (!erased) {
    for (let i = draw.strokes.length - 1; i >= 0; i--) {
      const s = draw.strokes[i];
      let hit = false;
      const hr = Math.max(hitRadius, s.thickness);
      if (s.tool === 'pen' || s.tool === 'highlighter') {
        for (const [px, py] of s.points) {
          if (Math.hypot(px - x, py - y) < hr) { hit = true; break; }
        }
      } else if (s.end) {
        const minX = Math.min(s.points[0][0], s.end[0]) - hr;
        const maxX = Math.max(s.points[0][0], s.end[0]) + hr;
        const minY = Math.min(s.points[0][1], s.end[1]) - hr;
        const maxY = Math.max(s.points[0][1], s.end[1]) + hr;
        if (x >= minX && x <= maxX && y >= minY && y <= maxY) hit = true;
      }
      if (hit) {
        draw.strokes.splice(i, 1);
        invoke('sync_strokes', { strokes: draw.strokes });
        erased = true;
        break;
      }
    }
  }

  if (erased) {
    undoneActions = [];
    render();
  }
}

function activeTool() {
  if (textMode) return 'text';
  return draw.tool;
}

canvas.addEventListener('mousedown', async e => {
  if (e.altKey && e.button === 0) {
    eraseAt(e.clientX, e.clientY);
    return;
  }

  // ── Handle Region Drag ──
  // Permitimos mover la región si:
  // 1. Está grabando y en modo dibujo
  // 2. Hace clic derecho (button 2) DENTRO de la región, o presiona SHIFT + Clic izquierdo
  // ── Handle Region Drag ──
  // Como ya no hay zona oscura, para mover la región se debe:
  // - Hacer clic derecho (2) o central (1) dentro de la región o cerca del borde.
  // - O hacer clic izquierdo manteniendo presionado Shift + Ctrl (u otra combinación si se desea, pero preferimos clics secundarios).
  if (recRegion && !recRegionMode && isRecording && draw.is_drawing) {
    // Si el usuario presiona botón derecho o central, independientemente de si está dentro o fuera, lo consideramos mover.
    // Esto es muy fácil: "Clic derecho y arrastra = Mueve la cámara"
    if (e.button === 2 || e.button === 1) {
      isDraggingRegion = true;
      regionDragOffset = { x: e.clientX - recRegion.x, y: e.clientY - recRegion.y };
      return;
    }
  }

  if (recRegionMode) {
    recRegionStart = { x: e.clientX, y: e.clientY };
    recRegionEnd   = { x: e.clientX, y: e.clientY };
    return;
  }

  if (snipMode) {
    snipStart = { x: e.clientX, y: e.clientY };
    snipEnd = { x: e.clientX, y: e.clientY };
    return;
  }
  
  if (ocrMode) {
    ocrStart = { x: e.clientX, y: e.clientY };
    ocrEnd = { x: e.clientX, y: e.clientY };
    return;
  }
  
  // ── Handle Click Outside/Inside during Text Editing ──
  if (textMode && textPos) {
    const fontSize = draw.thickness * 6;
    ctx.font = `${fontSize}px sans-serif`;
    const lines = textBuffer.split('\n');
    const lh = fontSize * 1.2;
    let maxW = 0;
    lines.forEach(l => maxW = Math.max(maxW, ctx.measureText(l).width));
    const bx = textAlign === 'right' ? textPos.x - maxW - 10 : textPos.x - 10;
    const by = textPos.y - fontSize;
    const bw = maxW + 20;
    const bh = lines.length * lh + 10;

    const insideBox = e.clientX >= bx && e.clientX <= bx + bw &&
                      e.clientY >= by && e.clientY <= by + bh;

    if (insideBox) {
      // ── Move cursor to the character nearest to the click ──
      const relY = e.clientY - by;
      const clickedLine = Math.max(0, Math.min(lines.length - 1, Math.floor(relY / lh)));
      const relX = e.clientX - (textAlign === 'right' ? textPos.x - maxW - 10 : textPos.x - 10) - 10; // -10 padding

      // Find char index in the clicked line
      const lineText = lines[clickedLine];
      let bestIdx = lineText.length;
      for (let ci = 0; ci <= lineText.length; ci++) {
        const w = ctx.measureText(lineText.slice(0, ci)).width;
        if (w >= relX) { bestIdx = ci; break; }
      }

      // Convert (clickedLine, bestIdx) → absolute cursorIndex in textBuffer
      let absIdx = 0;
      for (let li = 0; li < clickedLine; li++) absIdx += lines[li].length + 1;
      absIdx += bestIdx;

      cursorIndex = Math.max(0, Math.min(textBuffer.length, absIdx));
      render();
      return; // ← do NOT move the box or start a new stroke
    } else {
      // Clicked outside → commit text and exit text mode
      if (textBuffer.trim().length > 0) {
        const newId = Math.random().toString(36).substr(2, 9);
        texts.push({
          id: newId,
          x: textPos.x,
          y: textPos.y,
          content: textBuffer,
          color: draw.color,
          thickness: draw.thickness,
          alignment: textAlign
        });
        selectedTextId = newId;
        undoneActions = [];
      }
      textMode = false;
      textBuffer = '';
      textPos = null;
      cursorIndex = 0;
      if (!draw.is_drawing && !zoom.active) await appWindow.setIgnoreCursorEvents(true);
      render();
      // Continue to see if we clicked on another object or want to draw
    }
  }

  // ── Mode/Modifier check ──
  const isDrawingModifier = e.shiftKey || e.ctrlKey || draw.tool === 'ellipse';

  // ── Handle Images Interaction ──
  let clickedImgId: string | null = null;
  let clickedHandleIdx: number | null = null;

  if (selectedImageId && !isDrawingModifier) {
    const img = pastedImages.find(i => i.id === selectedImageId)!;
    const hs = 15;
    const hds = [[img.x, img.y], [img.x + img.w, img.y], [img.x, img.y + img.h], [img.x + img.w, img.y + img.h]];
    for (let i = 0; i < hds.length; i++) {
      if (Math.abs(e.clientX - hds[i][0]) < hs && Math.abs(e.clientY - hds[i][1]) < hs) {
        clickedHandleIdx = i; break;
      }
    }
  }

  if (clickedHandleIdx !== null && !isDrawingModifier) {
    isResizingImage = true;
    resizeHandle = clickedHandleIdx;
    const img = pastedImages.find(i => i.id === selectedImageId)!;
    initialResizeState = { thickness: 0, x: img.x, y: img.y, w: img.w, h: img.h };
    dragOffset = { x: e.clientX, y: e.clientY };
    return;
  }

  if (!isDrawingModifier) {
    for (const img of [...pastedImages].reverse()) {
      if (e.clientX >= img.x && e.clientX <= img.x + img.w && e.clientY >= img.y && e.clientY <= img.y + img.h) {
        clickedImgId = img.id; break;
      }
    }
  }

  if (clickedImgId && !isDrawingModifier) {
    selectedImageId = clickedImgId;
    isDraggingImage = true;
    selectedTextId = null;
    const img = pastedImages.find(i => i.id === clickedImgId)!;
    dragOffset = { x: e.clientX - img.x, y: e.clientY - img.y };
    render();
    return;
  } else if (!isDrawingModifier) {
    selectedImageId = null;
  }

  // ── Handle Text Interaction ──
  let clickedTextId: string | null = null;
  let clickedHandle: number | null = null;
  
  if (!isDrawingModifier) {
    // Check handles of selected text first
    if (selectedTextId) {
    const t = texts.find(tx => tx.id === selectedTextId)!;
    const fontSize = t.thickness * 6;
    ctx.font = `${fontSize}px sans-serif`;
    const lines = t.content.split('\n');
    const lh = fontSize * 1.2;
    let maxW = 0;
    lines.forEach(l => maxW = Math.max(maxW, ctx.measureText(l).width));
    const bx = t.alignment === 'right' ? t.x - maxW - 10 : t.x - 10;
    const by = t.y - fontSize;
    const bw = maxW + 20;
    const bh = lines.length * lh + 10;
    
    const hs = 12; // hit area for handle
    const handles = [
      [bx, by], [bx + bw, by], [bx, by + bh], [bx + bw, by + bh]
    ];
    for (let i = 0; i < handles.length; i++) {
      const [hx, hy] = handles[i];
      if (Math.abs(e.clientX - hx) < hs && Math.abs(e.clientY - hy) < hs) {
        clickedHandle = i;
        break;
      }
    }
  }

  if (clickedHandle !== null) {
    isResizingText = true;
    resizeHandle = clickedHandle;
    const t = texts.find(tx => tx.id === selectedTextId)!;
    initialResizeState = { thickness: t.thickness, x: t.x, y: t.y };
    dragOffset = { x: e.clientX, y: e.clientY };
    return;
  }

  // Hit-test bodies
  for (let i = texts.length - 1; i >= 0; i--) {
    const t = texts[i];
    const fontSize = t.thickness * 6;
    ctx.font = `${fontSize}px sans-serif`;
    const lines = t.content.split('\n');
    const lh = fontSize * 1.2;
    let maxW = 0;
    lines.forEach(l => maxW = Math.max(maxW, ctx.measureText(l).width));
    const bx = t.alignment === 'right' ? t.x - maxW - 10 : t.x - 10;
    const by = t.y - fontSize;
    const bw = maxW + 20;
    const bh = lines.length * lh + 10;
    
    if (e.clientX >= bx && e.clientX <= bx + bw && e.clientY >= by && e.clientY <= by + bh) {
      clickedTextId = t.id;
      break;
    }
  }

  if (clickedTextId) {
    selectedTextId = clickedTextId;
    isDraggingText = true;
    const t = texts.find(tx => tx.id === clickedTextId)!;
    dragOffset = { x: e.clientX - t.x, y: e.clientY - t.y };
    canvas.style.cursor = 'move';
    
    const now = Date.now();
    if (now - lastClickTime < 300) {
      textMode = true;
      textBuffer = t.content;
      textUndoStack = [];
      textRedoStack = [];
      textPos = { x: t.x, y: t.y };
      textAlign = t.alignment;
      cursorIndex = t.content.length;
      texts = texts.filter(tx => tx.id !== t.id);
      selectedTextId = null;
      isDraggingText = false;
      await appWindow.setIgnoreCursorEvents(false);
    } else if (e.button === 2) {
      // Right click on text -> Copy
      await writeText(t.content);
      showToast(t('ocrCopied'));
      selectedTextId = null;
      isDraggingText = false;
      e.preventDefault();
      return;
    }
    lastClickTime = now;
    render();
    return;
  } else {
    selectedTextId = null;
    canvas.style.cursor = draw.is_drawing ? (textMode ? 'text' : 'crosshair') : 'default';
  }
}

if (!draw.is_drawing) return;
if (e.button === 2) { // right-click stops drawing
  invoke('draw_toggle'); return;
}
mouseDown = true;
if (e.shiftKey) mouseUsedWithShift = true;
shapeStart = { x: e.clientX, y: e.clientY };
const tool = activeTool();
if (tool === 'text') {
  textPos = { x: e.clientX, y: e.clientY };
  if (!textMode) {
    textBuffer = '';
    textUndoStack = [];
    textRedoStack = [];
    textMode = true;
    cursorIndex = 0;
    await appWindow.setIgnoreCursorEvents(false);
  }
  render();
  return;
}
currentStroke = {
  points: [[e.clientX, e.clientY]], color: draw.color,
  thickness: draw.thickness, tool, highlight: draw.is_highlight
};
});

canvas.addEventListener('mousemove', e => {
  mousePos = { x: e.clientX, y: e.clientY };

  if (isDraggingRegion && recRegion && regionDragOffset) {
    recRegion.x = e.clientX - regionDragOffset.x;
    recRegion.y = e.clientY - regionDragOffset.y;
    render();
    return;
  }

  if (e.altKey) {
    if (e.buttons === 1) eraseAt(e.clientX, e.clientY);
    canvas.style.cursor = 'cell'; // Usa un cursor diferente para el borrador
    render();
    return;
  }

  if (recRegionMode && recRegionStart) {
    recRegionEnd = { x: e.clientX, y: e.clientY };
    render();
    return;
  }

  if (snipMode && snipStart) {
    snipEnd = { x: e.clientX, y: e.clientY };
    render();
    return;
  }

  if (ocrMode && ocrStart) {
    ocrEnd = { x: e.clientX, y: e.clientY };
    render();
    return;
  }

  if (isResizingImage && selectedImageId && initialResizeState) {
    const img = pastedImages.find(i => i.id === selectedImageId);
    if (img) {
      const dx = e.clientX - dragOffset.x;
      const dy = e.clientY - dragOffset.y;
      const ratio = initialResizeState.w / initialResizeState.h;
      
      if (resizeHandle === 3) { // bottom right
        img.w = Math.max(20, initialResizeState.w + dx);
        img.h = img.w / ratio;
      } else if (resizeHandle === 0) { // top left
        img.w = Math.max(20, initialResizeState.w - dx);
        img.h = img.w / ratio;
        img.x = initialResizeState.x + (initialResizeState.w - img.w);
        img.y = initialResizeState.y + (initialResizeState.h - img.h);
      } else if (resizeHandle === 1) { // top right
        img.w = Math.max(20, initialResizeState.w + dx);
        img.h = img.w / ratio;
        img.y = initialResizeState.y + (initialResizeState.h - img.h);
      } else if (resizeHandle === 2) { // bottom left
        img.w = Math.max(20, initialResizeState.w - dx);
        img.h = img.w / ratio;
        img.x = initialResizeState.x + (initialResizeState.w - img.w);
      }
      render();
    }
    return;
  }

  if (isDraggingImage && selectedImageId) {
    const img = pastedImages.find(i => i.id === selectedImageId);
    if (img) {
      img.x = e.clientX - dragOffset.x;
      img.y = e.clientY - dragOffset.y;
      render();
    }
    return;
  }

  if (isResizingText && selectedTextId && initialResizeState) {
    const t = texts.find(tx => tx.id === selectedTextId);
    if (t) {
      const dx = e.clientX - dragOffset.x;
      const dy = e.clientY - dragOffset.y;
      const dist = Math.sqrt(dx*dx + dy*dy);
      // Determine if we are growing or shrinking
      const scale = (dx + dy > 0) ? (1 + dist/200) : (1 / (1 + dist/200));
      t.thickness = Math.max(1, Math.min(50, initialResizeState.thickness * scale));
      render();
    }
    return;
  }

  if (isDraggingText && selectedTextId) {
    const t = texts.find(tx => tx.id === selectedTextId);
    if (t) {
      t.x = e.clientX - dragOffset.x;
      t.y = e.clientY - dragOffset.y;
      render();
    }
    return;
  }

  // Passive cursor hover effects
  if (!mouseDown) {
    let hoverText = false;
    let hoverHandleIdx: number | null = null;
    
    // Check handles of selected text first
    if (selectedTextId) {
      const t = texts.find(tx => tx.id === selectedTextId)!;
      const fontSize = t.thickness * 6;
      ctx.font = `${fontSize}px sans-serif`;
      const lines = t.content.split('\n');
      const lh = fontSize * 1.2;
      let maxW = 0;
      lines.forEach(l => maxW = Math.max(maxW, ctx.measureText(l).width));
      const bx = t.alignment === 'right' ? t.x - maxW - 10 : t.x - 10;
      const by = t.y - fontSize;
      const bw = maxW + 20;
      const bh = lines.length * lh + 10;
      
      const hs = 12;
      const handles = [[bx, by], [bx + bw, by], [bx, by + bh], [bx + bw, by + bh]];
      for (let i = 0; i < handles.length; i++) {
        const [hx, hy] = handles[i];
        if (Math.abs(e.clientX - hx) < hs && Math.abs(e.clientY - hy) < hs) {
          hoverHandleIdx = i; break;
        }
      }
    }

    if (hoverHandleIdx === null) {
      // Check image handles
      if (selectedImageId) {
        const img = pastedImages.find(i => i.id === selectedImageId)!;
        const hs = 12;
        const hds = [[img.x, img.y], [img.x + img.w, img.y], [img.x, img.y + img.h], [img.x + img.w, img.y + img.h]];
        for (let i = 0; i < hds.length; i++) {
          if (Math.abs(e.clientX - hds[i][0]) < hs && Math.abs(e.clientY - hds[i][1]) < hs) {
            hoverHandleIdx = i; break;
          }
        }
      }
    }

    if (hoverHandleIdx === null) {
      for (const t of texts) {
        const fontSize = t.thickness * 6;
        ctx.font = `${fontSize}px sans-serif`;
        const lines = t.content.split('\n');
        const lh = fontSize * 1.2;
        let maxW = 0;
        lines.forEach(l => maxW = Math.max(maxW, ctx.measureText(l).width));
        const bx = t.alignment === 'right' ? t.x - maxW - 10 : t.x - 10;
        const by = t.y - fontSize;
        const bw = maxW + 20;
        const bh = lines.length * lh + 10;
        if (e.clientX >= bx && e.clientX <= bx + bw && e.clientY >= by && e.clientY <= by + bh) {
          hoverText = true; break;
        }
      }
      if (!hoverText) {
        for (const img of pastedImages) {
          if (e.clientX >= img.x && e.clientX <= img.x + img.w && e.clientY >= img.y && e.clientY <= img.y + img.h) {
            hoverText = true; break;
          }
        }
      }
    }

    if (hoverHandleIdx !== null) {
      canvas.style.cursor = (hoverHandleIdx === 0 || hoverHandleIdx === 3) ? 'nwse-resize' : 'nesw-resize';
    } else if (hoverText) {
      canvas.style.cursor = 'move';
    } else if (recRegion && isRecording) {
      canvas.style.cursor = draw.is_drawing ? (textMode ? 'text' : 'crosshair') : 'default';
    } else {
      canvas.style.cursor = draw.is_drawing ? (textMode ? 'text' : 'crosshair') : 'default';
    }
  }

  render();
  if (!draw.is_drawing || !mouseDown || !currentStroke || !shapeStart) return;
  const tool = currentStroke.tool;
  if (tool === 'pen' || tool === 'highlighter') {
    currentStroke.points.push([e.clientX, e.clientY]);
  } else {
    currentStroke.end = [e.clientX, e.clientY];
  }
  render();
});

canvas.addEventListener('mouseup', async e => {
  isDraggingText = false;
  isResizingText = false;
  isDraggingImage = false;
  isResizingImage = false;
  isDraggingRegion = false;
  regionDragOffset = null;
  resizeHandle = null;
  initialResizeState = null;
  // ── Region recording selection ──────────────────────────────────────────────
  if (recRegionMode && recRegionStart && recRegionEnd) {
    const rx1 = Math.min(recRegionStart.x, recRegionEnd.x);
    const ry1 = Math.min(recRegionStart.y, recRegionEnd.y);
    let rw  = Math.abs(recRegionEnd.x - recRegionStart.x);
    let rh  = Math.abs(recRegionEnd.y - recRegionStart.y);

    if (rw > 10 && rh > 10) {
      // Apply aspect ratio preset
      if (recRegionPreset === '16:9') { rh = Math.round(rw * 9 / 16); }
      else if (recRegionPreset === '9:16') { rw = Math.round(rh * 9 / 16); }
      else if (recRegionPreset === '1:1')  { const s = Math.min(rw, rh); rw = s; rh = s; }

      recRegion = { x: rx1, y: ry1, w: rw, h: rh };
    }

    recRegionMode = false;
    recRegionStart = null;
    recRegionEnd = null;
    canvas.style.cursor = 'default';
    if (!draw.is_drawing && !zoom.active) await appWindow.setIgnoreCursorEvents(true);
    render();
    // Re-open the recording dialog
    await appWindow.show();
    await appWindow.setFocus();
    showRecordingDialog();
    return;
  }

  if (snipMode && snipStart && snipEnd) {
    const x1 = Math.min(snipStart.x, snipEnd.x);
    const y1 = Math.min(snipStart.y, snipEnd.y);
    const w = Math.abs(snipEnd.x - snipStart.x);
    const h = Math.abs(snipEnd.y - snipStart.y);
    
    if (w > 5 && h > 5) {
      // Map to desktop coordinates if zoomed
      const realX = Math.round(zoom.x + x1 / zoom.level);
      const realY = Math.round(zoom.y + y1 / zoom.level);
      const realW = Math.round(w / zoom.level);
      const realH = Math.round(h / zoom.level);
      
      // CRITICAL: Hide selection UI and drawings before capturing
      snipMode = false;
      snipStart = null;
      snipEnd = null;
      canvas.style.cursor = 'default';
      
      // Force clear the canvas so nothing is visible even if the hide is delayed
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      try {
        if (!isAppVisible) {
          await appWindow.hide();
          await new Promise(r => setTimeout(r, 200));
        } else {
          render(); // Show drawings but no snip UI
          await new Promise(r => setTimeout(r, 100));
        }

        const path = await invoke<string>('save_region', { x: realX, y: realY, w: realW, h: realH });
        showToast(t('copied'));
      } catch (err) {
        showToast(`${t('error')} ${err}`);
      } finally {
        if (isAppVisible) {
          await appWindow.show();
          await appWindow.setFocus();
        } else {
          await appWindow.hide();
        }
        render(); 
      }
    } else {
      snipMode = false;
      snipStart = null;
      snipEnd = null;
      canvas.style.cursor = 'default';
    }
    
    if (!draw.is_drawing && !zoom.active) await appWindow.setIgnoreCursorEvents(true);
    render();
    return;
  }
  
  if (ocrMode && ocrStart && ocrEnd) {
    const x1 = Math.min(ocrStart.x, ocrEnd.x);
    const y1 = Math.min(ocrStart.y, ocrEnd.y);
    const w = Math.abs(ocrEnd.x - ocrStart.x);
    const h = Math.abs(ocrEnd.y - ocrStart.y);
    
    if (w > 5 && h > 5) {
      // Map to desktop coordinates if zoomed
      const realX = Math.round(zoom.x + x1 / zoom.level);
      const realY = Math.round(zoom.y + y1 / zoom.level);
      const realW = Math.round(w / zoom.level);
      const realH = Math.round(h / zoom.level);
      
      ocrMode = false;
      ocrStart = null;
      ocrEnd = null;
      canvas.style.cursor = 'default';
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      try {
        // 1. Clear the canvas so the overlay is fully transparent before capture
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        if (!isAppVisible) {
          await appWindow.hide();
        }
        // 2. Wait for the screen to update without our overlay
        await new Promise(r => setTimeout(r, 250));

        // 3. Capture the clean screen region (no Zume overlay visible)
        const base64 = await invoke<string>('capture_region_base64', { x: realX, y: realY, w: realW, h: realH });

        // 4. NOW show loading HUD after capture is done
        isOcrLoading = true;
        render();

        const text = await invoke<string>('run_native_ocr', { base64Img: base64 });
        isOcrLoading = false;
        
        if (text.trim().length > 0) {
          try {
            await writeText(text.trim());
            showToast(t('ocrCopied'));
          } catch(e) {
            console.error("Clipboard error:", e);
            showToast(`${t('errorCopy')} ${e}`);
          }
        }
      } catch (err) {
        isOcrLoading = false;
        showToast(`${t('error')} ${err}`);
      } finally {
        // Always reset OCR state and return cursor control to other apps
        ocrMode = false;
        ocrStart = null;
        ocrEnd = null;
        canvas.style.cursor = 'default';
        selectedTextId = null; // Deselect so the app goes back to passive mode
        isOcrLoading = false;
        render();
        // Return control to the user: make the overlay non-interactive
        if (!draw.is_drawing && !zoom.active) {
          await appWindow.setIgnoreCursorEvents(true);
        }
        // Hide window if it was already hidden before OCR started
        if (!isAppVisible) {
          await appWindow.hide();
        }
      }
    } else {
      ocrMode = false;
      ocrStart = null;
      ocrEnd = null;
      canvas.style.cursor = 'default';
    }
    
    if (!draw.is_drawing && !zoom.active && !selectedTextId) await appWindow.setIgnoreCursorEvents(true);
    render();
    return;
  }
  
  if (!draw.is_drawing || !mouseDown || !currentStroke) return;
  mouseDown = false;
  if (currentStroke.tool !== 'pen' && currentStroke.tool !== 'highlighter') {
    currentStroke.end = [e.clientX, e.clientY];
  }
  invoke('add_stroke', { stroke: currentStroke });
  draw.strokes.push(currentStroke);
  undoneActions = [];
  currentStroke = null;
  shapeStart = null;
  render();
});

canvas.addEventListener('contextmenu', e => e.preventDefault());

canvas.addEventListener('wheel', e => {
  e.preventDefault();
  const scrollUp = e.deltaY < 0;
  if (timerEl) {
    if (e.ctrlKey) {
      // Change font size
      timerFontSize = Math.max(50, Math.min(600, timerFontSize + (scrollUp ? 10 : -10)));
    } else {
      // Change time
      if (scrollUp) timerSec += 60;
      else timerSec = Math.max(0, timerSec - 60);
    }
    updateTimer();
    return;
  }
  if (draw.is_drawing && !e.ctrlKey) {
    // Plain scroll in draw mode → change thickness
    invoke('set_thickness', { delta: scrollUp ? 1.0 : -1.0 });
  }
  // Ctrl+scroll is intercepted by the global Rust hook (WH_MOUSE_LL) for zooming
}, { passive: false });

// ── Keyboard ──────────────────────────────────────────────────────────────────
window.addEventListener('keydown', async e => {
  const key = e.key;
  const ctrl = e.ctrlKey, shift = e.shiftKey, alt = e.altKey;

  // ── Timer interaction ──
  if (timerEl) {
    if (key === 'ArrowUp')   { timerSec += 60; updateTimer(); return; }
    if (key === 'ArrowDown') { timerSec = Math.max(0, timerSec - 60); updateTimer(); return; }
    if (key === 'ArrowRight'){ timerSec += 10; updateTimer(); return; }
    if (key === 'ArrowLeft') { timerSec = Math.max(0, timerSec - 10); updateTimer(); return; }
    if (key === '+' || key === '=') { timerFontSize = Math.min(600, timerFontSize + 10); updateTimer(); return; }
    if (key === '-') { timerFontSize = Math.max(50, timerFontSize - 10); updateTimer(); return; }
    if (key === 'Escape')    { clearTimer(); return; }
  }

  // ── Text mode intercept ──
  if (textMode) {
    if (key === 'Escape') {
      if (textBuffer.trim().length > 0) {
        const newId = Math.random().toString(36).substr(2, 9);
        texts.push({
          id: newId,
          x: textPos!.x,
          y: textPos!.y,
          content: textBuffer,
          color: draw.color,
          thickness: draw.thickness,
          alignment: textAlign
        });
        selectedTextId = newId;
        undoneActions = [];
      }
      textMode = false; textBuffer = ''; textPos = null; cursorIndex = 0; render();
      if (!draw.is_drawing && !zoom.active) await appWindow.setIgnoreCursorEvents(true);
      return;
    }
    if (key === 'Enter') {
      // Insert newline at cursor
      textUndoStack.push(textBuffer);
      textRedoStack = [];
      textBuffer = textBuffer.slice(0, cursorIndex) + '\n' + textBuffer.slice(cursorIndex);
      cursorIndex++;
      render();
      return;
    }
    if (key === 'Backspace') {
      if (cursorIndex > 0) {
        textUndoStack.push(textBuffer);
        textRedoStack = [];
        textBuffer = textBuffer.slice(0, cursorIndex - 1) + textBuffer.slice(cursorIndex);
        cursorIndex--;
      }
      render(); return;
    }
    if (key === 'Delete') {
      if (cursorIndex < textBuffer.length) {
        textUndoStack.push(textBuffer);
        textRedoStack = [];
        textBuffer = textBuffer.slice(0, cursorIndex) + textBuffer.slice(cursorIndex + 1);
      }
      render(); return;
    }
    if (key === 'Tab') { 
      e.preventDefault(); 
      textBuffer = textBuffer.slice(0, cursorIndex) + '    ' + textBuffer.slice(cursorIndex);
      cursorIndex += 4;
      render(); return; 
    }
    if (key === 'ArrowLeft') {
      if (ctrl) {
        // Jump to start of previous word
        let i = cursorIndex - 1;
        while (i > 0 && textBuffer[i - 1] === ' ') i--;
        while (i > 0 && textBuffer[i - 1] !== ' ' && textBuffer[i - 1] !== '\n') i--;
        cursorIndex = i;
      } else {
        cursorIndex = Math.max(0, cursorIndex - 1);
      }
      render(); return;
    }
    if (key === 'ArrowRight') {
      if (ctrl) {
        // Jump to end of next word
        let i = cursorIndex;
        while (i < textBuffer.length && textBuffer[i] !== ' ' && textBuffer[i] !== '\n') i++;
        while (i < textBuffer.length && textBuffer[i] === ' ') i++;
        cursorIndex = i;
      } else {
        cursorIndex = Math.min(textBuffer.length, cursorIndex + 1);
      }
      render(); return;
    }
    if (key === 'ArrowUp' || key === 'ArrowDown') {
      e.preventDefault();
      if (e.altKey) {
        // Alt+Arrow moves the text box position itself
        if (key === 'ArrowUp') textPos!.y -= 2; else textPos!.y += 2;
        render(); return;
      }
      // Real line-based cursor navigation
      const lines = textBuffer.split('\n');
      // Find which line the cursor is on and its column
      let lineStart = 0;
      let lineIdx = 0;
      for (let i = 0; i < lines.length; i++) {
        const lineEnd = lineStart + lines[i].length;
        if (cursorIndex <= lineEnd) { lineIdx = i; break; }
        lineStart += lines[i].length + 1; // +1 for '\n'
      }
      const col = cursorIndex - lineStart;

      if (key === 'ArrowUp') {
        if (lineIdx === 0) {
          cursorIndex = 0; // already on first line → jump to start
        } else {
          const prevLine = lines[lineIdx - 1];
          // start of previous line in buffer
          let prevLineStart = 0;
          for (let i = 0; i < lineIdx - 1; i++) prevLineStart += lines[i].length + 1;
          cursorIndex = prevLineStart + Math.min(col, prevLine.length);
        }
      } else {
        if (lineIdx === lines.length - 1) {
          cursorIndex = textBuffer.length; // last line → jump to end
        } else {
          const nextLine = lines[lineIdx + 1];
          let nextLineStart = 0;
          for (let i = 0; i <= lineIdx; i++) nextLineStart += lines[i].length + 1;
          cursorIndex = nextLineStart + Math.min(col, nextLine.length);
        }
      }
      render(); return;
    }

    if (key === '+' || key === '=') { await invoke('set_thickness', { delta: 1.0 }); return; }
    if (key === '-')                 { await invoke('set_thickness', { delta: -1.0 }); return; }
    if (ctrl && key.toLowerCase() === 'z') {
      if (textUndoStack.length > 0) {
        textRedoStack.push(textBuffer);
        textBuffer = textUndoStack.pop()!;
        cursorIndex = Math.min(cursorIndex, textBuffer.length);
        render();
      }
      return;
    }
    if (ctrl && key.toLowerCase() === 'y') {
      if (textRedoStack.length > 0) {
        textUndoStack.push(textBuffer);
        textBuffer = textRedoStack.pop()!;
        cursorIndex = Math.min(cursorIndex, textBuffer.length);
        render();
      }
      return;
    }
    // Typing characters
    if (key.length === 1 && !ctrl && !alt) {
      textUndoStack.push(textBuffer);
      textRedoStack = [];
      textBuffer = textBuffer.slice(0, cursorIndex) + key + textBuffer.slice(cursorIndex);
      cursorIndex++;
      render(); return;
    }
    return;
  }

  if (ctrl && key.toLowerCase() === 'c' && selectedTextId) {
    const t = texts.find(tx => tx.id === selectedTextId);
    if (t) {
      await writeText(t.content);
      showToast(t('ocrCopied'));
    }
    return;
  }


  // ── Delete selected objects ──
  if (key === 'Delete') {
    if (selectedImageId) {
      pastedImages = pastedImages.filter(img => img.id !== selectedImageId);
      selectedImageId = null;
      undoneActions = [];
      render();
      return;
    }
    if (selectedTextId) {
      texts = texts.filter(t => t.id !== selectedTextId);
      selectedTextId = null;
      undoneActions = [];
      render();
      return;
    }
  }

  // ── Mode controls ──
  if (alt && key === '1') { e.preventDefault(); await invoke('draw_toggle'); return; }
  if (alt && key === '2') { 
    e.preventDefault(); 
    snipMode = true; 
    await appWindow.show();
    await appWindow.setIgnoreCursorEvents(false); 
    canvas.style.cursor = 'crosshair'; 
    render(); 
    return; 
  }
  if (alt && key === '3') { e.preventDefault(); showTimer(); return; }
  if (alt && key === '6') { e.preventDefault(); await triggerDictationFlow(); return; }

  // ── Exit all modes (Enter) ──
  if (key === 'Enter' && !textMode) {
    if (snipMode) {
      snipMode = false; snipStart = null; snipEnd = null;
      canvas.style.cursor = 'default';
      if (!draw.is_drawing && !zoom.active) await appWindow.setIgnoreCursorEvents(true);
    }
    if (draw.is_drawing) await invoke('draw_toggle');
    if (zoom.active) await invoke('zoom_toggle');
    if (timerEl) clearTimer();
    render();
    return;
  }

  // ── Zoom arrows (always active when zoomed) ──
  if (zoom.active) {
    if (key === 'ArrowUp')   { e.preventDefault(); await invoke('zoom_in'); return; }
    if (key === 'ArrowDown') { e.preventDefault(); await invoke('zoom_out'); return; }
    if (key === 'ArrowLeft') { e.preventDefault(); await invoke('zoom_pan', { dx: -50, dy: 0 }); return; }
    if (key === 'ArrowRight'){ e.preventDefault(); await invoke('zoom_pan', { dx: 50,  dy: 0 }); return; }
  }

  // ── Exit all modes (Escape) ──
  if (key === 'Escape') {
    let was_active = false;
    
    if (timerEl) { clearTimer(); was_active = true; }
    
    if (snipMode) {
      snipMode = false; snipStart = null; snipEnd = null;
      canvas.style.cursor = 'default';
      was_active = true;
    }
    
    if (draw.is_drawing) {
      await invoke('draw_toggle');
      was_active = true;
    }
    
    if (zoom.active) {
      // For the mouse hook zoom, we want to reset to 1.0
      await invoke('zoom_toggle'); 
      was_active = true;
    }

    const recDialog = document.getElementById('rec-dialog');
    if (recDialog) {
      recDialog.remove();
      was_active = true;
    }

    if (was_active) {
      await appWindow.setIgnoreCursorEvents(true);
      render();
      lastEscTime = 0; // Reset double-esc timer
      return;
    } else {
      const now = Date.now();
      if (now - lastEscTime < 800) {
        toggleAppVisibility();
        lastEscTime = 0;
      } else {
        lastEscTime = now;
        showToast(t('hideHint'));
      }
      return;
    }
  }

  if (!draw.is_drawing) return;

  // ── Draw mode shortcuts ──
  const k = key.toLowerCase();
  const colorMap: Record<string, string> = {
    r:'red', g:'green', b:'blue', y:'yellow', o:'orange', p:'pink',
  };
  if (key === 'Shift') {
    if (shiftPressedTime === 0) {
      shiftPressedTime = Date.now();
      mouseUsedWithShift = false;
    }
  }
  if (key === 'Tab') {
    e.preventDefault();
  }

  if (!ctrl && colorMap[k]) {
    await invoke('set_color', { color: colorMap[k], highlight: draw.is_highlight });
    return;
  }

  // Whiteboard / Blackboard
  if (k === 'w') { await invoke('set_background', { bg: draw.background === 'white' ? 'transparent' : 'white' }); return; }
  if (k === 'k' && !shift) { await invoke('set_background', { bg: draw.background === 'black' ? 'transparent' : 'black' }); return; }

  // Tools set by modifier (handled in mousedown for shapes)
  // T = text
  if (k === 't') {
    textMode = true;
    textAlign = shift ? 'right' : 'left';
    textBuffer = '';
    textUndoStack = [];
    textRedoStack = [];
    canvas.style.cursor = 'text';
    render();
    return;
  }

  // X = blur (simulated with thick semi-transparent white)
  if (k === 'x') { await invoke('set_color', { color: 'white', highlight: true }); return; }

  // Thickness
  if (key === '+' || key === '=') { await invoke('set_thickness', { delta: 1.0 }); return; }
  if (key === '-')                 { await invoke('set_thickness', { delta: -1.0 }); return; }
  if (ctrl && k === 'y') {
    const action = undoneActions.pop();
    if (action) {
      if (action.type === 'text') {
        texts.push(action.item);
      } else if (action.type === 'stroke') {
        draw.strokes.push(action.item);
        invoke('sync_strokes', { strokes: draw.strokes });
      } else if (action.type === 'image') {
        pastedImages.push(action.item);
      }
      render();
    }
    return;
  }
  if (k === 'z') { 
    if (texts.length > 0) {
      undoneActions.push({ type: 'text', item: texts.pop()! });
      render();
    } else if (draw.strokes.length > 0) {
      undoneActions.push({ type: 'stroke', item: draw.strokes.pop()! });
      invoke('sync_strokes', { strokes: draw.strokes });
      render();
    }
    return; 
  }
  if (k === 'e') { 
    texts = [];
    undoneActions = [];
    await invoke('erase_all'); 
    render();
    return; 
  }
  if (key === ' ')                 { // Center cursor
    await invoke('zoom_pan', { dx: 0, dy: 0 });
    return;
  }

  // Save / Copy
  if (ctrl && shift && k === 'c') { /* crop clipboard – skip */ return; }
  if (ctrl && k === 'c') {
    try {
      canvas.toBlob(async blob => {
        if (!blob) return;
        await writeText('[Screenshot copied]');
        showToast(t('clipboardCopied'));
      });
    } catch { showToast(t('errorCopy')); }
    return;
  }
  if (ctrl && shift && k === 's') { /* crop save – skip */ return; }
  if (ctrl && k === 'v' && !textMode) {
    try {
      const dataUrl = await invoke<string | null>('read_clipboard_image');
      if (dataUrl) {
        const imgEl = new Image();
        imgEl.onload = () => {
          const id = Math.random().toString(36).substr(2, 9);
          let w = imgEl.width, h = imgEl.height;
          const maxDim = 400;
          if (w > maxDim || h > maxDim) {
            const ratio = Math.min(maxDim/w, maxDim/h);
            w *= ratio; h *= ratio;
          }
          pastedImages.push({ id, x: mousePos.x - w/2, y: mousePos.y - h/2, w, h, img: imgEl });
          selectedImageId = id;
          undoneActions = [];
          render();
        };
        imgEl.src = dataUrl;
      }
    } catch (e) { showToast(t('errorPaste')); }
    return;
  }

  if (ctrl && k === 's') {
    try {
      // Clear canvas and hide window so drawings aren't captured
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      await appWindow.hide();
      await new Promise(r => setTimeout(r, 200));

      const path: string = await invoke('save_screenshot');
      showToast(t('copied'));
    } catch (err) { 
      showToast(t('errorSave')); 
    } finally {
      await appWindow.show();
      await appWindow.setFocus();
      render(); // Restore drawings
    }
    return;
  }

  if (key === 'Escape') {
    await invoke('draw_toggle');
    lastEscTime = 0; // reset
    return;
  }

  // Shape tool based on modifiers (update live tool)
  const tool = ctrl && shift ? 'line'
             : ctrl          ? 'rect'
             : shift         ? 'arrow'
             : k === 's'     ? 'arrow'
             : k === 'tab'    ? 'ellipse'
             :                 'pen';
  if (tool !== draw.tool) { await invoke('set_tool', { tool }); }
});

window.addEventListener('keyup', async e => {
  if (e.key === 'Shift') {
    const duration = Date.now() - shiftPressedTime;
    if (duration < 300 && !mouseUsedWithShift) {
      await invoke('set_highlight', { highlight: !draw.is_highlight });
    }
    shiftPressedTime = 0;
  }
  if (!draw.is_drawing || textMode) return;
  const k = e.key.toLowerCase();
  const tool = e.ctrlKey && e.shiftKey ? 'line'
             : e.ctrlKey               ? 'rect'
             : e.shiftKey              ? 'arrow'
             : 'pen';
  if (tool !== draw.tool) await invoke('set_tool', { tool });
});

// ── Timer ─────────────────────────────────────────────────────────────────────
let timerInterval: ReturnType<typeof setInterval> | null = null;
let timerEl: HTMLDivElement | null = null;
let timerSec = 600;
let timerFontSize = 220;

function showTimer() {
  if (timerEl) { clearTimer(); return; }
  appWindow.setIgnoreCursorEvents(false);
  timerEl = document.createElement('div');
  timerEl.style.cssText = `
    position:fixed;top:0;left:0;width:100vw;height:100vh;
    display:flex;align-items:center;justify-content:center;
    background:rgba(0,0,0,0.8);
    font:bold 220px "Segoe UI", monospace;color:#fff;
    text-shadow:0 0 40px rgba(0,0,0,0.5);
    z-index:9999;user-select:none;cursor:default;`;
  document.body.appendChild(timerEl);
  timerSec = 600; // Default to 10 mins
  updateTimer();
  timerInterval = setInterval(() => {
    if (timerSec > 0) {
      timerSec--;
      updateTimer();
    } else {
      clearTimer();
    }
  }, 1000);
}
function updateTimer() {
  if (!timerEl) return;
  const m = Math.floor(timerSec / 60), s = timerSec % 60;
  timerEl.textContent = `${m}:${s.toString().padStart(2, '0')}`;
  timerEl.style.color = timerSec <= 60 ? '#ff5252' : '#fff';
  timerEl.style.fontSize = `${timerFontSize}px`;
}
function clearTimer() {
  if (timerInterval) clearInterval(timerInterval);
  if (timerEl) { timerEl.remove(); timerEl = null; }
  timerInterval = null;
  if (!draw.is_drawing && !zoom.active && !snipMode) appWindow.setIgnoreCursorEvents(true);
}

// ── Screen Recording ─────────────────────────────────────────────────────────
let mediaRecorder: MediaRecorder | null = null;
let recordedChunks: Blob[] = [];
let isRecording = false;
let currentRecordingPath = '';

async function showRecordingDialog() {
  if (document.getElementById('rec-dialog') || isRecording) return;
  await appWindow.setIgnoreCursorEvents(false);
  
  let mics: MediaDeviceInfo[] = [];
  try {
    const devices = await navigator.mediaDevices.enumerateDevices();
    mics = devices.filter(d => d.kind === 'audioinput');
  } catch (e) {
    console.warn("Could not enumerate devices", e);
  }
  
  const div = document.createElement('div');
  div.id = 'rec-dialog';
  div.style.cssText = `
    position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);
    background:#fff;color:#000;padding:35px;
    border-radius:6px;font-family:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    box-shadow:0 10px 50px rgba(0,0,0,0.15);
    z-index:10000;width:720px;max-height:90vh;overflow-y:auto;
  `;
  
  let micOptions = mics.length > 0 
    ? mics.map((m, i) => `<option value="${m.deviceId}">${m.label || `${t('micLabel')} ${i+1}`}</option>`).join('')
    : `<option value="">${t('defaultMic')}</option>`;
  
  div.innerHTML = `
    <h3 id="rec-title" style="margin-top:0;font-size:22px;color:#000;display:flex;align-items:center;gap:12px;font-weight:600;margin-bottom:25px;">
      <span id="rec-icon" style="font-size:26px;">🔴</span> <span id="rec-text">${t('recTitleScreen')}</span>
    </h3>

    <div style="display:flex;gap:20px;margin-bottom:25px;">
      <!-- Left Column: Video & Region -->
      <div style="flex:1;display:flex;flex-direction:column;gap:15px;">
        <div id="video-section" style="padding:15px; border:1px solid #eee; border-radius:4px; background:#fafafa; transition: all 0.3s; flex:1; display:flex; flex-direction:column; justify-content:center;">
           <span style="font-size:11px; color:#888; display:block; margin-bottom:10px; text-transform:uppercase; letter-spacing:1px; font-weight:600;">${t('camVideo')}</span>
           <label style="display:flex;align-items:center;gap:12px;cursor:default;">
             <input type="checkbox" checked disabled style="width:18px;height:18px; accent-color:#000;">
             <span style="font-size:14px; color:#333;">${t('captureScreen')}</span>
           </label>
        </div>

        <div id="region-section" style="padding:15px; border:1px solid #eee; border-radius:4px; background:#fafafa; flex:2; display:flex; flex-direction:column; justify-content:center;">
          <span style="font-size:11px; color:#888; display:block; margin-bottom:10px; text-transform:uppercase; letter-spacing:1px; font-weight:600;">${t('recRegion')}</span>
          <div style="display:flex;gap:6px;margin-bottom:10px;flex-wrap:wrap;">
            <button data-preset="free" class="preset-btn" style="flex:1;min-width:60px;padding:6px 4px;border:1px solid #ddd;border-radius:4px;cursor:pointer;font-size:11px;background:${recRegionPreset==='free'?'#000':'#fff'};color:${recRegionPreset==='free'?'#fff':'#333'}">${t('recPresetFree')}</button>
            <button data-preset="16:9" class="preset-btn" style="flex:1;min-width:60px;padding:6px 4px;border:1px solid #ddd;border-radius:4px;cursor:pointer;font-size:11px;background:${recRegionPreset==='16:9'?'#000':'#fff'};color:${recRegionPreset==='16:9'?'#fff':'#333'}">${t('recPreset169')}</button>
            <button data-preset="9:16" class="preset-btn" style="flex:1;min-width:60px;padding:6px 4px;border:1px solid #ddd;border-radius:4px;cursor:pointer;font-size:11px;background:${recRegionPreset==='9:16'?'#000':'#fff'};color:${recRegionPreset==='9:16'?'#fff':'#333'}">${t('recPreset916')}</button>
            <button data-preset="1:1"  class="preset-btn" style="flex:1;min-width:60px;padding:6px 4px;border:1px solid #ddd;border-radius:4px;cursor:pointer;font-size:11px;background:${recRegionPreset==='1:1'?'#000':'#fff'};color:${recRegionPreset==='1:1'?'#fff':'#333'}">${t('recPreset11')}</button>
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            <button id="rec-region-btn" style="flex:1;padding:8px;border:1px solid ${recRegion?'#16a34a':'#000'};border-radius:4px;cursor:pointer;font-size:12px;font-weight:600;background:${recRegion?'#16a34a':'#fff'};color:${recRegion?'#fff':'#000'};transition:all 0.2s;">
              ${recRegion ? t('recRegionActive') : '📐 ' + t('recRegionBtn')}
            </button>
            ${recRegion ? '<button id="rec-region-clear" style="padding:8px 12px;border:1px solid #ddd;border-radius:4px;cursor:pointer;font-size:12px;background:#fff;color:#666;">✕</button>' : ''}
          </div>
          ${recRegion ? '<div style="font-size:11px;color:#16a34a;margin-top:6px;font-weight:500;">' + recRegion.w + '\u00d7' + recRegion.h + ' px</div>' : '<div style="font-size:11px;color:#999;margin-top:6px;">' + t('recRegionDesc') + '</div>'}
        </div>
      </div>

      <!-- Right Column: Audio & Solo Grabar Audio -->
      <div style="flex:1;display:flex;flex-direction:column;gap:15px;">
        <div style="padding:15px; border:1px solid #eee; border-radius:4px; background:#fafafa; flex:1; display:flex; flex-direction:column; justify-content:center;">
          <span style="font-size:11px; color:#888; display:block; margin-bottom:10px; text-transform:uppercase; letter-spacing:1px; font-weight:600;">${t('audioConfig')}</span>
          <label style="display:flex;align-items:center;gap:12px;margin-bottom:12px;cursor:pointer;">
            <input type="checkbox" id="rec-sys-audio" checked style="width:18px;height:18px;accent-color:#000;">
            <span style="font-size:14px; color:#333;">${t('sysAudio')}</span>
          </label>

          <label style="display:flex;align-items:center;gap:12px;margin-bottom:12px;cursor:pointer;">
            <input type="checkbox" id="rec-mic-audio" checked style="width:18px;height:18px;accent-color:#000;">
            <span style="font-size:14px; color:#333;">${t('micAudio')}</span>
          </label>

          <div id="mic-sel-container" style="margin-top:10px;">
            <select id="rec-mic" style="width:100%;padding:10px;border-radius:4px;background:#fff;color:#000;border:1px solid #ddd;outline:none;font-size:13px;cursor:pointer;">
              ${micOptions}
            </select>
          </div>
        </div>

        <label style="display:flex;align-items:center;gap:12px;cursor:pointer;background:#fff;padding:15px;border-radius:4px;border:1px solid #eee; transition: all 0.3s; box-shadow: 0 2px 8px rgba(0,0,0,0.02); flex:1; display:flex; align-items:center;" id="only-audio-container">
          <input type="checkbox" id="rec-only-audio" style="width:20px;height:20px;accent-color:#ef4444;">
          <div style="flex:1;">
            <span style="font-size:14px;font-weight:bold;display:block;color:#000;">${t('onlyAudio')}</span>
            <span style="font-size:11px;color:#666;">${t('onlyAudioDesc')}</span>
          </div>
        </label>
      </div>
    </div>

    <div style="display:flex;gap:12px;justify-content:flex-end;">
      <button id="rec-cancel" style="padding:10px 24px;background:none;color:#000;border:1px solid #000;border-radius:4px;cursor:pointer;transition:all 0.2s;font-size:13px;font-weight:600;text-transform:uppercase;letter-spacing:1px;">${t('btnCancel')}</button>
      <button id="rec-start" style="padding:10px 24px;background:#000;color:#fff;border:1px solid #000;border-radius:4px;cursor:pointer;font-weight:600;transition:all 0.2s;font-size:13px;text-transform:uppercase;letter-spacing:1px;">${t('btnStart')}</button>
    </div>
  `;
  document.body.appendChild(div);

  const sysAudioCb = document.getElementById('rec-sys-audio') as HTMLInputElement;
  const micAudioCb = document.getElementById('rec-mic-audio') as HTMLInputElement;
  const micSel = document.getElementById('mic-sel-container') as HTMLDivElement;
  const onlyAudioCb = document.getElementById('rec-only-audio') as HTMLInputElement;
  const videoSection = document.getElementById('video-section') as HTMLDivElement;
  const recTitle = document.getElementById('rec-title') as HTMLElement;
  const recIcon = document.getElementById('rec-icon') as HTMLElement;
  const recText = document.getElementById('rec-text') as HTMLElement;
  const startBtn = document.getElementById('rec-start') as HTMLButtonElement;
  const cancelBtn = document.getElementById('rec-cancel') as HTMLButtonElement;
  const onlyAudioContainer = document.getElementById('only-audio-container') as HTMLElement;
  
  micAudioCb.addEventListener('change', () => {
    micSel.style.opacity = micAudioCb.checked ? '1' : '0.4';
    micSel.style.pointerEvents = micAudioCb.checked ? 'auto' : 'none';
  });

  const updateUI = () => {
    const isAudio = onlyAudioCb.checked;
    const accentColor = isAudio ? '#3b82f6' : '#ef4444';
    const bgColor = isAudio ? '#f0f7ff' : '#fff5f5';
    
    recIcon.textContent = isAudio ? '🎙️' : '🔴';
    recText.textContent = isAudio ? t('recTitleAudio') : t('recTitleScreen');
    
    startBtn.textContent = isAudio ? t('btnRecordAudio') : t('btnStart');
    startBtn.style.background = isAudio ? '#3b82f6' : '#000';
    startBtn.style.borderColor = isAudio ? '#3b82f6' : '#000';

    videoSection.style.opacity = isAudio ? '0.4' : '1';
    videoSection.style.pointerEvents = isAudio ? 'none' : 'auto';
    
    onlyAudioContainer.style.background = isAudio ? bgColor : '#fff';
    onlyAudioContainer.style.borderColor = isAudio ? accentColor : '#eee';
    onlyAudioCb.style.accentColor = accentColor;
  };

  onlyAudioCb.addEventListener('change', updateUI);

  // ── Region section wiring ──────────────────────────────────────────────────
  const regionSection = document.getElementById('region-section') as HTMLDivElement;
  const regionBtn = document.getElementById('rec-region-btn') as HTMLButtonElement | null;
  const regionClearBtn = document.getElementById('rec-region-clear') as HTMLButtonElement | null;

  // Preset buttons
  div.querySelectorAll<HTMLButtonElement>('.preset-btn').forEach(btn => {
    btn.onclick = () => {
      recRegionPreset = btn.dataset.preset as typeof recRegionPreset;
      div.querySelectorAll<HTMLButtonElement>('.preset-btn').forEach(b => {
        const active = b.dataset.preset === recRegionPreset;
        b.style.background = active ? '#000' : '#fff';
        b.style.color = active ? '#fff' : '#333';
      });
    };
  });

  // Draw region button
  if (regionBtn) {
    regionBtn.onclick = async () => {
      div.remove();
      // Enter region-draw mode (reuses snipMode variables)
      recRegionMode = true;
      recRegionStart = null;
      recRegionEnd = null;
      await appWindow.show();
      await appWindow.setIgnoreCursorEvents(false);
      canvas.style.cursor = 'crosshair';
      render();
      // Re-open dialog once region is drawn (handled in mouseup via recRegionMode flag)
    };
  }

  // Clear region button
  if (regionClearBtn) {
    regionClearBtn.onclick = () => {
      recRegion = null;
      div.remove();
      showRecordingDialog();
    };
  }

  // Only-audio hides region section
  const origUpdateUI = updateUI;
  onlyAudioCb.addEventListener('change', () => {
    const isAudio = onlyAudioCb.checked;
    if (regionSection) {
      regionSection.style.opacity = isAudio ? '0.4' : '1';
      regionSection.style.pointerEvents = isAudio ? 'none' : 'auto';
    }
  });

  // Hover effects for buttons
  startBtn.onmouseenter = () => { if (!onlyAudioCb.checked) startBtn.style.opacity = '0.8'; };
  startBtn.onmouseleave = () => { startBtn.style.opacity = '1'; };
  cancelBtn.onmouseenter = () => { cancelBtn.style.background = '#000'; cancelBtn.style.color = '#fff'; };
  cancelBtn.onmouseleave = () => { cancelBtn.style.background = 'none'; cancelBtn.style.color = '#000'; };
  
  document.getElementById('rec-cancel')!.onclick = async () => {
    div.remove();
    if (!draw.is_drawing && !zoom.active && !snipMode) {
      await appWindow.setIgnoreCursorEvents(true);
      if (!isAppVisible) await appWindow.hide();
    }
  };
  
  document.getElementById('rec-start')!.onclick = async () => {
    const useMic = micAudioCb.checked;
    const useSys = sysAudioCb.checked;
    const onlyAudio = (document.getElementById('rec-only-audio') as HTMLInputElement).checked;
    const micId = (document.getElementById('rec-mic') as HTMLSelectElement).value;
    div.remove();
    await startRecording(useMic, useSys, micId, onlyAudio, recRegion);
  };
}

async function startRecording(useMic: boolean, useSys: boolean, micId: string, onlyAudio: boolean = false, region: RecRegion | null = null) {
  try {
    let displayStream: MediaStream | null = null;
    
    // 1. Get Video Source (if not only audio)
    if (!onlyAudio) {
      displayStream = await navigator.mediaDevices.getDisplayMedia({
        video: { 
          displaySurface: "monitor",
          frameRate: { ideal: 60, max: 60 } 
        },
        audio: false // We use Rust for system audio
      });

      // ── Region crop: pipe the full displayStream through a hidden canvas ──
      if (region && displayStream) {
        const cropW = region.w;
        const cropH = region.h;
        const cropX = region.x;
        const cropY = region.y;

        const cropCanvas = document.createElement('canvas');
        cropCanvas.width  = cropW;
        cropCanvas.height = cropH;
        const cropCtx = cropCanvas.getContext('2d')!;
        const sourceVideo = document.createElement('video');
        sourceVideo.srcObject = displayStream;
        sourceVideo.muted = true;
        await sourceVideo.play();

        // Scale factor between the captured resolution and CSS pixels
        const scaleX = sourceVideo.videoWidth  / window.screen.width;
        const scaleY = sourceVideo.videoHeight / window.screen.height;

        let cropRunning = true;
        const drawCrop = () => {
          if (!cropRunning) return;
          const currX = recRegion ? recRegion.x : cropX;
          const currY = recRegion ? recRegion.y : cropY;
          cropCtx.drawImage(
            sourceVideo,
            Math.round(currX * scaleX), Math.round(currY * scaleY),
            Math.round(cropW * scaleX), Math.round(cropH * scaleY),
            0, 0, cropW, cropH
          );
          requestAnimationFrame(drawCrop);
        };
        drawCrop();

        // Replace displayStream with the cropped canvas stream
        const croppedStream = cropCanvas.captureStream(60);
        // Copy original audio tracks (none here, but keep pattern clean)
        displayStream.getAudioTracks().forEach(t => croppedStream.addTrack(t));
        // Stop crop loop when original stream ends
        displayStream.getVideoTracks()[0].onended = () => { cropRunning = false; };
        displayStream = croppedStream;
      }
    }
    
    let combinedStream: MediaStream;

    // 2. Audio Mixing Logic
    if (useMic || useSys) {
      let sampleRate = 44100; // Default
      let channels = 2;

      try {
        // Wait for native audio to report its hardware config
        const configPromise = new Promise<{rate: number, chans: number}>((resolve) => {
           const eventToWatch = useSys ? 'native-audio-start' : 'native-mic-start';
           const unlisten = listen<[number, number]>(eventToWatch, (event) => {
              unlisten.then(f => f());
              resolve({ rate: event.payload[0], chans: event.payload[1] });
           });
           // Timeout safety
           setTimeout(() => resolve({rate: 48000, chans: 2}), 1000);
        });

        if (useSys) {
           await invoke('start_native_audio', { isMic: false });
        }
        if (useMic) {
           await invoke('start_native_audio', { isMic: true });
        }

        const config = await configPromise;
        sampleRate = config.rate;
        channels = config.chans;
      } catch (e) {
        console.error("Native audio failed to start:", e);
      }

      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)({
        sampleRate: sampleRate,
      });
      // CRITICAL: Prevent echo loop by never connecting to audioCtx.destination
      await audioCtx.resume();
      
      const destination = audioCtx.createMediaStreamDestination();
      const mixer = audioCtx.createGain();
      mixer.connect(destination);
      let hasAudio = false;

      // Add NATIVE system audio to mixer
      if (useSys) {
          const BUFFER_SIZE = 1024; // Lower buffer = less latency
          let audioQueueL: number[] = [];
          let audioQueueR: number[] = [];
          
          const scriptNode = audioCtx.createScriptProcessor(BUFFER_SIZE, 0, 2);
          scriptNode.onaudioprocess = (e) => {
            const outL = e.outputBuffer.getChannelData(0);
            const outR = e.outputBuffer.getChannelData(1);
            
            for (let i = 0; i < BUFFER_SIZE; i++) {
              const val = audioQueueL.shift() || 0;
              outL[i] = val;
              outR[i] = audioQueueR.shift() || val;
            }
          };
          
          listen<number[]>('native-audio-chunk', (event) => {
            const data = event.payload;
            // Rust sends MONO now, so we just push all samples to both channels
            audioQueueL.push(...data);
            audioQueueR.push(...data);
            
            // Aggressive latency protection
            if (audioQueueL.length > 2000) {
              audioQueueL.splice(0, audioQueueL.length - 1000);
              audioQueueR.splice(0, audioQueueR.length - 1000);
            }
          });

          scriptNode.connect(mixer);
          hasAudio = true;
      }

      // Native Mic Capture
      if (useMic) {
          const micQueueL: number[] = [];
          const micQueueR: number[] = [];
          
          const micNode = audioCtx.createScriptProcessor(1024, 0, 2);
          micNode.onaudioprocess = (e) => {
            const outputL = e.outputBuffer.getChannelData(0);
            const outputR = e.outputBuffer.getChannelData(1);
            for (let i = 0; i < outputL.length; i++) {
              const val = micQueueL.shift() || 0;
              outputL[i] = val;
              outputR[i] = micQueueR.shift() || val;
            }
          };

          listen<number[]>('native-mic-chunk', (event) => {
            const data = event.payload;
            micQueueL.push(...data);
            micQueueR.push(...data);
            if (micQueueL.length > 2000) {
              micQueueL.splice(0, micQueueL.length - 1000);
              micQueueR.splice(0, micQueueR.length - 1000);
            }
          });

          micNode.connect(mixer);
          hasAudio = true;
      }

      if (onlyAudio) {
         const now = new Date();
         const timestamp = now.toISOString().replace(/[:.]/g, '-').slice(0, 19);
         const filename = `audio_${timestamp}.mp3`;
         const audioDir = await invoke<string>('get_audio_dir');
         // Ensure path is clean and single-slashed
         const path = (audioDir + '\\' + filename).replace(/[\/\\]+/g, '\\');
         
         currentRecordingPath = path;
         await invoke('start_wav_record', { 
            path: path, 
            sampleRate: audioCtx.sampleRate, 
            channels: 2 
         });
         
         console.log("Grabación nativa 100% Rust iniciada (Cero Latencia).");
      }

      if (hasAudio && destination.stream.getAudioTracks().length > 0) {
        const tracks = [];
        if (displayStream) tracks.push(...displayStream.getVideoTracks());
        tracks.push(...destination.stream.getAudioTracks());
        
        combinedStream = new MediaStream(tracks);
        console.log(`Grabando con ${destination.stream.getAudioTracks().length} pistas de audio mezcladas.`);
      } else {
        combinedStream = displayStream || new MediaStream();
      }
    } else {
      combinedStream = displayStream || new MediaStream();
    }
    
    if (combinedStream.getTracks().length === 0) {
       showToast(t('noSources'));
       return;
    }
    
    // Prefer MP3/MP4 if supported, else WebM
    // Selection of format and extension
    let mimeType = onlyAudio ? 'audio/webm' : 'video/webm;codecs=vp9';
    let extension = onlyAudio ? 'mp3' : 'mp4';
    
    if (!onlyAudio) {
      if (MediaRecorder.isTypeSupported('video/mp4;codecs="avc1.424028, mp4a.40.2"')) {
         mimeType = 'video/mp4;codecs="avc1.424028, mp4a.40.2"';
         extension = 'mp4';
      }
    }
    
    // Set recording options
    const options: any = { mimeType };
    if (!onlyAudio) options.videoBitsPerSecond = 8000000;
    
    mediaRecorder = new MediaRecorder(combinedStream, options);
    recordedChunks = [];
    
    mediaRecorder.ondataavailable = e => {
      if (e.data.size > 0) recordedChunks.push(e.data);
    };
    
    mediaRecorder.onstop = async () => {
      if (displayStream) {
        displayStream.getTracks().forEach(track => track.stop());
      }
      
      if (onlyAudio) {
        await invoke('finish_wav_record');
        showToast(t('audioSaved'));
      } else {
        showToast(t('videoSaving'));
        const blob = new Blob(recordedChunks, { type: mimeType });
        const buffer = await blob.arrayBuffer();
        const bytes = Array.from(new Uint8Array(buffer));
        
        try {
          const path = await invoke<string>('save_video', { bytes, extension });
          currentRecordingPath = path;
          showToast(t('videoSaved'));
        } catch(e) {
          showToast(`${t('errorRecord')} ${e}`);
        }
      }
      
      // Open folder and select the file
      if (currentRecordingPath) {
        const normalizedPath = currentRecordingPath.replace(/[\/\\]+/g, '\\');
        // Small delay to ensure OS has finished file lock/write
        setTimeout(async () => {
          await invoke('show_in_folder', { path: normalizedPath });
        }, 200);
      }
      
      combinedStream.getTracks().forEach(t => t.stop());
      isRecording = false;
      render();
    };
    
    // Auto stop if user clicks "stop sharing" native button
    if (displayStream && displayStream.getVideoTracks().length > 0) {
      displayStream.getVideoTracks()[0].onended = () => {
        stopRecording();
      };
    }
    
    mediaRecorder.start(1000);
    isRecording = true;
    if (!draw.is_drawing && !zoom.active && !snipMode) await appWindow.setIgnoreCursorEvents(true);
    
    // Respect user visibility preference during recording
    if (!isAppVisible) {
      await appWindow.hide();
    } else {
      await appWindow.show();
      await appWindow.setFocus();
    }
    
    render();
    
    // Hide that annoying sharing bar automatically!
    setTimeout(() => invoke('hide_sharing_bar'), 1000);
    
  } catch (err) {
    showToast(`${t('error')} ${err}`);
    if (!draw.is_drawing && !zoom.active && !snipMode) await appWindow.setIgnoreCursorEvents(true);
  }
}

async function stopRecording() {
  if (mediaRecorder && mediaRecorder.state !== 'inactive') {
    mediaRecorder.stop();
    isRecording = false;
    
    // Stop native audio capture
    try {
      await invoke('stop_native_audio');
    } catch(e) {}
    
    // Restore window state based on visibility preference
    if (isAppVisible) {
      await appWindow.show();
      await appWindow.setFocus();
    } else {
      await appWindow.hide();
    }
    
    render();
  }
}

// ── Toast ─────────────────────────────────────────────────────────────────────
function showToast(msg: string) {
  const el = document.createElement('div');
  el.innerHTML = msg;
  el.style.cssText = `position:fixed;bottom:30px;left:50%;transform:translateX(-50%);
    background:rgba(0,0,0,0.8);color:#fff;padding:12px 24px;border-radius:8px;
    font:14px "Segoe UI", sans-serif;z-index:9999;animation:fadeout 3.5s forwards;text-align:center;line-height:1.5;box-shadow:0 4px 12px rgba(0,0,0,0.3);`;
  document.head.insertAdjacentHTML('beforeend',
    `<style>@keyframes fadeout{0%{opacity:1}80%{opacity:1}100%{opacity:0}}</style>`);
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 3600);
}

function showCredits() {
  if (document.getElementById('credits-dialog')) return;
  
  const div = document.createElement('div');
  div.id = 'credits-dialog';
  div.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: #fff;
    color: #000;
    padding: 40px;
    border-radius: 4px;
    box-shadow: 0 4px 30px rgba(0,0,0,0.1);
    text-align: center;
    width: 300px;
    z-index: 10000;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  `;

  div.innerHTML = `
    <div style="font-size: 20px; font-weight: 600; margin-bottom: 2px;">nextappcode</div>
    <div style="font-size: 14px; color: #666; margin-bottom: 25px;">Zume v1.0</div>
    
    <div style="font-size: 15px; margin-bottom: 5px;">Jose Luis Mamani Caceres</div>
    <div style="font-size: 13px; margin-bottom: 30px;">
      <a href="mailto:nextappcodesoporte@gmail.com" style="color: #666; text-decoration: none; border-bottom: 1px solid #ccc;">nextappcodesoporte@gmail.com</a>
    </div>

    <button id="credits-close" style="background: none; border: 1px solid #000; padding: 6px 24px; font-size: 12px; cursor: pointer; text-transform: uppercase; letter-spacing: 1px; transition: all 0.2s; font-weight: 600;">
      ${t('creditsBtn')}
    </button>
  `;
  
  document.body.appendChild(div);
  appWindow.setIgnoreCursorEvents(false);
  
  const closeBtn = document.getElementById('credits-close')!;
  closeBtn.onmouseenter = () => { closeBtn.style.background = '#000'; closeBtn.style.color = '#fff'; };
  closeBtn.onmouseleave = () => { closeBtn.style.background = 'none'; closeBtn.style.color = '#000'; };
  
  closeBtn.onclick = async () => {
    div.remove();
    if (!draw.is_drawing && !zoom.active && !snipMode) {
      await appWindow.setIgnoreCursorEvents(true);
      // Do NOT hide the window here — there may be strokes/texts/images on screen
    }
  };
}

function showFeatures() {
  if (document.getElementById('features-dialog')) return;
  
  const div = document.createElement('div');
  div.id = 'features-dialog';
  div.style.cssText = `
    position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%);
    background: #fff; color: #000; padding: 0; border-radius: 6px;
    box-shadow: 0 10px 40px rgba(0,0,0,0.15); width: 480px; z-index: 10000;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    display: flex; flex-direction: column; overflow: hidden;
  `;

  div.innerHTML = `
    <div style="display: flex; background: #f5f5f5; border-bottom: 1px solid #ddd;">
      <button class="ft-tab active" data-tab="tab-c1" style="flex:1; padding:10px 2px; border:none; background:#fff; cursor:pointer; font-weight:bold; border-bottom: 2px solid #000; font-size:11px;">Alt + 1</button>
      <button class="ft-tab" data-tab="tab-c2" style="flex:1; padding:10px 2px; border:none; background:transparent; cursor:pointer; font-weight:normal; border-bottom: 2px solid transparent; font-size:11px;">Alt + 2</button>
      <button class="ft-tab" data-tab="tab-c3" style="flex:1; padding:10px 2px; border:none; background:transparent; cursor:pointer; font-weight:normal; border-bottom: 2px solid transparent; font-size:11px;">Alt + 3</button>
      <button class="ft-tab" data-tab="tab-c4" style="flex:1; padding:10px 2px; border:none; background:transparent; cursor:pointer; font-weight:normal; border-bottom: 2px solid transparent; font-size:11px;">Alt + 4</button>
      <button class="ft-tab" data-tab="tab-c5" style="flex:1; padding:10px 2px; border:none; background:transparent; cursor:pointer; font-weight:normal; border-bottom: 2px solid transparent; font-size:11px;">Alt + 5</button>
      <button class="ft-tab" data-tab="tab-c6" style="flex:1; padding:10px 2px; border:none; background:transparent; cursor:pointer; font-weight:normal; border-bottom: 2px solid transparent; font-size:11px;">Alt + 6</button>
      <button class="ft-tab" data-tab="tab-others" style="flex:1; padding:10px 2px; border:none; background:transparent; cursor:pointer; font-weight:normal; border-bottom: 2px solid transparent; font-size:11px;">${t('tabOthers')}</button>
    </div>
    
    <div style="padding: 25px; height: 320px; overflow-y: auto; text-align: left; font-size: 13px; line-height: 1.6;">
      <div id="tab-c1" class="ft-content" style="display:block;">
        <h3 style="margin:0 0 10px 0; border-bottom: 1px solid #eee; padding-bottom:5px;">${t('fC1Title')}</h3>
        ${t('fC1L1')}${t('fC1L2')}${t('fC1L3')}${t('fC1L4')}${t('fC1L5')}
        ${t('fColors')}
        ${t('fColL1')}${t('fColL2')}
        ${t('fEdit')}
        ${t('fEdL1')}${t('fEdL2')}${t('fEdL3')}${t('fEdL4')}
      </div>
      
      <div id="tab-c2" class="ft-content" style="display:none;">
        <h3 style="margin:0 0 10px 0; border-bottom: 1px solid #eee; padding-bottom:5px;">${t('fC2Title')}</h3>
        ${t('fC2L1')}${t('fC2L2')}${t('fC2L3')}
      </div>

      <div id="tab-c3" class="ft-content" style="display:none;">
        <h3 style="margin:0 0 10px 0; border-bottom: 1px solid #eee; padding-bottom:5px;">${t('fC3Title')}</h3>
        ${t('fC3L1')}${t('fC3L2')}${t('fC3L3')}
      </div>
      
      <div id="tab-c4" class="ft-content" style="display:none;">
        <h3 style="margin:0 0 10px 0; border-bottom: 1px solid #eee; padding-bottom:5px;">${t('fC4Title')}</h3>
        ${t('fC4L1')}${t('fC4L2')}
        ${t('fC4L3')}${t('fC4L4')}${t('fC4L5')}${t('fC4L6')}
        ${t('fC4L7')}${t('fC4L8')}${t('fC4L9')}
      </div>

      <div id="tab-c5" class="ft-content" style="display:none;">
        <h3 style="margin:0 0 10px 0; border-bottom: 1px solid #eee; padding-bottom:5px;">${t('fC5Title')}</h3>
        ${t('fC5L1')}${t('fC5L2')}${t('fC5L3')}
      </div>

      <div id="tab-c6" class="ft-content" style="display:none;">
        <h3 style="margin:0 0 10px 0; border-bottom: 1px solid #eee; padding-bottom:5px;">${t('fC6Title')}</h3>
        ${t('fC6L1')}${t('fC6L2')}${t('fC6L3')}
      </div>

      <div id="tab-others" class="ft-content" style="display:none;">
        <h3 style="margin:0 0 10px 0; border-bottom: 1px solid #eee; padding-bottom:5px;">${t('fOTitle1')}</h3>
        ${t('fOL1')}${t('fOL2')}
        ${t('fOTitle2')}
        ${t('fOL3')}${t('fOL4')}${t('fOL5')}
        ${t('fOTitle3')}
        ${t('fOL6')}${t('fOL7')}
      </div>
    </div>
    
    <div style="padding: 12px 20px; border-top: 1px solid #eee; text-align: right; background: #fafafa;">
      <button id="features-close" style="background: #000; color:#fff; border: none; padding: 8px 24px; font-size: 13px; font-weight: bold; cursor: pointer; border-radius: 4px; transition: opacity 0.2s;">
        ${t('fGotIt')}
      </button>
    </div>
  `;
  
  document.body.appendChild(div);
  appWindow.setIgnoreCursorEvents(false);
  
  const tabs = div.querySelectorAll('.ft-tab') as NodeListOf<HTMLButtonElement>;
  const contents = div.querySelectorAll('.ft-content') as NodeListOf<HTMLDivElement>;
  
  tabs.forEach(t => {
    t.onclick = () => {
      tabs.forEach(btn => {
        btn.style.fontWeight = 'normal';
        btn.style.background = 'transparent';
        btn.style.borderBottomColor = 'transparent';
      });
      t.style.fontWeight = 'bold';
      t.style.background = '#fff';
      t.style.borderBottomColor = '#000';
      
      contents.forEach(c => c.style.display = 'none');
      document.getElementById(t.dataset.tab!)!.style.display = 'block';
    };
  });
  
  const closeBtn = document.getElementById('features-close')!;
  closeBtn.onmouseenter = () => closeBtn.style.opacity = '0.8';
  closeBtn.onmouseleave = () => closeBtn.style.opacity = '1';
  closeBtn.onclick = async () => {
    div.remove();
    if (!draw.is_drawing && !zoom.active && !snipMode) {
      await appWindow.setIgnoreCursorEvents(true);
      // Removed appWindow.hide() here as it would hide all drawings unexpectedly
    }
  };
}

// ── Init ──────────────────────────────────────────────────────────────────────
// ── Dictation animation loop ──────────────────────────────────────────────────
/** Drives the pulsing mic icon in the HUD while isDictating is active.
 *  Started by triggerDictationFlow; self-terminates when isDictating turns false. */
function dictatingAnimLoop() {
  if (!isDictating) return; // self-stop when toggled off
  render();
  requestAnimationFrame(dictatingAnimLoop);
}

(async () => {
  try {
    const dpr = window.devicePixelRatio || 1;
    const [w, h]: [number, number] = await invoke('get_screen_size');
    
    // Set logical size (how it looks in the app)
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    
    // Set physical size (the resolution of the drawing buffer)
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    
    // Ensure drawings scale with DPI
    ctx.scale(dpr, dpr);
    
    // Critical for sharpness during zoom
    canvas.style.imageRendering = 'auto'; // Browser decides for smoothness
    (canvas as any).style.imageRendering = '-webkit-optimize-contrast'; // For Chromium-based sharpness
    
  } catch (e) {
    console.error("Failed to get screen size:", e);
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.scale(dpr, dpr);
  }
  render();
})();