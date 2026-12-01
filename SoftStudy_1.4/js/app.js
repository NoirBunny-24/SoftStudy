// Cada materia enlaza sus unidades para que el catálogo y su contenido sigan siendo independientes.
const subjects = ["Física", "Matemáticas", "Programación", "Inglés"];
const notePositionStorageKey = "proyecto24:nota-posicion";

// El contenido está integrado en SoftStudy: no necesita cargar la guía para mostrar las lecciones.
// Las unidades avanzan desde conceptos básicos hasta su aplicación y un repaso final.
const programmingUnits = [
    {
        title: "Unidad 1: Bases de la programación",
        description: "Conoce qué es un programa y cómo representar datos y pasos sencillos.",
        topics: [
            {
                title: "1. Introducción a la programación",
                explanation: "Programar es escribir instrucciones precisas para resolver una tarea. Antes de codificar, identifica qué datos necesitas, qué pasos seguirás y qué resultado esperas.",
                examples: [
                    { language: "PSeInt", code: 'Proceso Saludo\n    Escribir "¡Hola, mundo!"\nFinProceso' },
                    { language: "Python", code: 'print("¡Hola, mundo!")' },
                ],
                practice: "Cambia el mensaje del ejemplo para que salude a alguien por su nombre.",
            },
            {
                title: "2. Algoritmos, entrada y salida",
                explanation: "Un algoritmo ordena los pasos de una solución. Muchos programas reciben datos, los procesan y muestran un resultado. En Python, input() siempre entrega texto; conviértelo con int() o float() si necesitas un número.",
                examples: [
                    { language: "PSeInt", code: 'Proceso Saludar\n    Definir nombre Como Cadena\n    Escribir "¿Cómo te llamas?"\n    Leer nombre\n    Escribir "¡Hola, ", nombre, "!"\nFinProceso' },
                    { language: "Python", code: 'nombre = input("¿Cómo te llamas? ")\nprint("¡Hola,", nombre + "!")' },
                ],
                practice: "Pide el nombre y el grupo de una persona, y muestra un saludo que incluya ambos datos.",
            },
            {
                title: "3. Variables y tipos de datos",
                explanation: "Una variable es un nombre asociado a un dato que el programa puede volver a utilizar. Entre los tipos básicos están los enteros, números decimales, cadenas de texto y valores lógicos.",
                examples: [
                    { language: "PSeInt", code: 'Proceso Presentar\n    Definir nombre Como Cadena\n    Definir edad Como Entero\n    nombre <- "Ana"\n    edad <- 18\n    Escribir nombre, " tiene ", edad, " años."\nFinProceso' },
                    { language: "Python", code: 'nombre = "Ana"\nedad = 18\nprint(nombre, "tiene", edad, "años.")' },
                ],
                practice: "Guarda tu nombre y edad en variables, y muestra una oración que use los dos valores.",
            },
        ],
    },
    {
        title: "Unidad 2: Lógica y control del programa",
        description: "Combina valores y condiciones para elegir acciones o repetir instrucciones.",
        topics: [
            {
                title: "4. Operadores",
                explanation: "Los operadores permiten calcular y comparar valores. En PSeInt el resto se escribe MOD; en Python se escribe %. Usa == para comparar y = para asignar en Python.",
                examples: [
                    { language: "PSeInt", code: 'Proceso Calcular\n    Definir a, b Como Real\n    a <- 8\n    b <- 3\n    Escribir "Suma: ", a + b\n    Escribir "¿a es mayor que b? ", a > b\nFinProceso' },
                    { language: "Python", code: 'a = 8\nb = 3\nprint("Suma:", a + b)\nprint("¿a es mayor que b?", a > b)' },
                ],
                practice: "Calcula el área de un rectángulo con variables para el ancho y el alto.",
            },
            {
                title: "5. Decisiones: Si y SiNo",
                explanation: "Una condición tiene un resultado verdadero o falso. Si se cumple, el programa ejecuta un bloque; si no, puede ejecutar otro. Para varios casos puedes encadenar SiNo Si en PSeInt o elif en Python.",
                examples: [
                    { language: "PSeInt", code: 'Proceso RevisarEdad\n    Definir edad Como Entero\n    Leer edad\n    Si edad >= 18 Entonces\n        Escribir "Eres mayor de edad."\n    SiNo\n        Escribir "Eres menor de edad."\n    FinSi\nFinProceso' },
                    { language: "Python", code: 'edad = int(input("¿Cuántos años tienes? "))\nif edad >= 18:\n    print("Eres mayor de edad.")\nelse:\n    print("Eres menor de edad.")' },
                ],
                practice: "Pide una nota de 0 a 100 y muestra si está aprobada cuando sea 60 o más.",
            },
            {
                title: "6. Repeticiones: Para, Mientras y Repetir",
                explanation: "Un bucle repite instrucciones. Usa Para/for cuando conoces la cantidad de repeticiones y Mientras/while cuando dependen de una condición. En un bucle Mientras, algo debe cambiar para que pueda terminar.",
                examples: [
                    { language: "PSeInt", code: 'Proceso Contar\n    Definir i Como Entero\n    Para i <- 1 Hasta 5 Hacer\n        Escribir i\n    FinPara\nFinProceso' },
                    { language: "Python", code: 'for i in range(1, 6):\n    print(i)' },
                ],
                practice: "Pide un número y muestra los números desde 1 hasta ese valor.",
            },
        ],
    },
    {
        title: "Unidad 3: Datos y soluciones reutilizables",
        description: "Agrupa información y divide una solución en funciones que puedas volver a usar.",
        topics: [
            {
                title: "7. Cadenas, listas y diccionarios",
                explanation: "Las cadenas representan texto; las listas guardan varios valores ordenados; y los diccionarios relacionan claves con valores. En Python las posiciones de una lista empiezan en 0. PSeInt ofrece arreglos, que normalmente empiezan en 1.",
                examples: [
                    { language: "PSeInt", code: 'Proceso PromediarNotas\n    Definir notas, suma Como Real\n    Definir i Como Entero\n    Dimension notas[3]\n    suma <- 0\n    Para i <- 1 Hasta 3 Hacer\n        Leer notas[i]\n        suma <- suma + notas[i]\n    FinPara\n    Escribir "Promedio: ", suma / 3\nFinProceso' },
                    { language: "Python", code: 'notas = [8, 9, 10]\nnotas.append(7)\nsuma = 0\nfor nota in notas:\n    suma = suma + nota\nprint("Promedio:", suma / len(notas))' },
                    { language: "Python: diccionarios", code: 'calificaciones = {"Ana": 9, "Luis": 8}\ncalificaciones["Mia"] = 10\nfor nombre, nota in calificaciones.items():\n    print(nombre, "obtuvo", nota)' },
                ],
                practice: "Crea una lista con cuatro números y calcula su suma. Luego crea un diccionario con tres productos y sus precios.",
            },
            {
                title: "8. Funciones y procedimientos",
                explanation: "Una función agrupa instrucciones bajo un nombre, puede recibir parámetros y devolver un resultado. Así puedes reutilizar una solución sin copiar el mismo código. En Python, una función sin return explícito devuelve None.",
                examples: [
                    { language: "PSeInt", code: 'Funcion resultado <- Duplicar(numero)\n    Definir resultado Como Entero\n    resultado <- numero * 2\nFinFuncion\n\nProceso UsarFuncion\n    Escribir Duplicar(4)\nFinProceso' },
                    { language: "Python", code: 'def duplicar(numero):\n    return numero * 2\n\nprint(duplicar(4))' },
                ],
                practice: "Crea una función que reciba el ancho y el alto de un rectángulo y devuelva su área.",
            },
        ],
    },
    {
        title: "Unidad 4: Python y código claro",
        description: "Aprende a reutilizar herramientas y a escribir programas fáciles de comprender.",
        topics: [
            {
                title: "9. Librerías en Python",
                explanation: "Las librerías reúnen código reutilizable. Python incluye módulos como math y random; otros paquetes se instalan solo cuando el proyecto los necesita. Importar el módulo deja claro de dónde viene cada función.",
                examples: [
                    { language: "Python: math", code: 'import math\n\nraiz = math.sqrt(16)\nprint(raiz)' },
                    { language: "Python: random", code: 'import random\n\nnumero = random.randint(1, 10)\nprint(numero)' },
                ],
                practice: "Genera un entero al azar entre 1 y 10 con random.randint(). Después prueba math.sqrt() con distintos valores.",
            },
            {
                title: "10. Cómo escribir código claro",
                explanation: "Elige nombres que expliquen su propósito, mantén la indentación consistente, divide problemas grandes y prueba casos distintos. Los comentarios son más útiles cuando explican por qué se tomó una decisión, no cuando repiten literalmente el código.",
                examples: [
                    { language: "PSeInt", code: '// Calcula el precio con descuento\nprecioFinal <- precio * 0.9' },
                    { language: "Python", code: '# Calcula el precio con descuento\nprecio_final = precio * 0.9' },
                ],
                practice: "Revisa un ejercicio anterior: mejora sus nombres y prueba qué pasa con un valor límite o inesperado.",
            },
        ],
    },
    {
        title: "Unidad 5: Repaso integrador",
        description: "Combina los conceptos de las unidades anteriores en retos cada vez más completos.",
        topics: [
            {
                title: "11. Ejercicios de repaso",
                explanation: "Antes de programar cada reto, anota los datos de entrada, los pasos necesarios y el resultado esperado. Elige PSeInt o Python y resuelve primero sin mirar ejemplos.",
                activities: [
                    "Presentación: pide un nombre y un año de nacimiento; muestra una edad aproximada.",
                    "Par o impar: pide un entero y decide si es divisible entre 2.",
                    "Tabla de multiplicar: usa un bucle para mostrar los productos del 1 al 10.",
                    "Promedio: pide tres notas, calcula el promedio e indica si es al menos 60.",
                    "Área reutilizable: crea una función que reciba el ancho y el alto de un rectángulo.",
                    "Lista y diccionario: suma los elementos de una lista y consulta un precio guardado por nombre.",
                    "Validación: comprueba que las notas estén dentro del rango de 0 a 100 antes de calcular.",
                ],
            },
        ],
    },
];

/*
 * Mejoras pendientes (se mantienen fuera del alcance del temario actual):
 * - Materias: permitir agregar/editar y conservar el catálogo en localStorage.
 * - Apuntes: evaluar si conviene recordar el estado abierto/cerrado sin abrirlos por defecto.
 * - Exámenes: empezar con preguntas de opción múltiple y verdadero/falso; después sumar
 *   dificultad, niveles, temporizador, revisión, calificaciones/estrellas y compartir resultados.
 * - Música: agregar repetición de pista/lista, controles de lista y selección de MP3 del usuario.
 *   Una web estática no puede explorar ni escribir en la carpeta del proyecto sin permiso explícito:
 *   IndexedDB permitiría conservar archivos en este navegador; compartirlos requiere un servidor.
 * - Accesibilidad y diseño adaptable: probar navegación por teclado y pantallas pequeñas al crecer.
 */

const subjectGrid = document.querySelector("#subject-grid");
const searchInput = document.querySelector("#subject-search");
const resultsCount = document.querySelector("#results-count");
const emptyResults = document.querySelector("#empty-results");
const subjectsSection = document.querySelector(".subjects-section");
const subjectDetail = document.querySelector("#subject-detail");
const detailTitle = document.querySelector("#detail-title");
const unitList = document.querySelector("#unit-list");
const backButton = document.querySelector("#back-to-subjects");
const themeSelect = document.querySelector("#theme-select");
const trackSelect = document.querySelector("#track-select");
const musicPlayer = document.querySelector("#music-player");
const musicStatus = document.querySelector("#music-status");
const musicPlayerShell = document.querySelector(".music-player");
const currentTrackName = document.querySelector("#current-track-name");
const musicPlayToggle = document.querySelector("#music-play-toggle");
const musicLoopToggle = document.querySelector("#music-loop");
const musicProgress = document.querySelector("#music-progress");
const musicCurrentTime = document.querySelector("#music-current-time");
const musicDuration = document.querySelector("#music-duration");
const effectsEnabledInput = document.querySelector("#effects-enabled");
const effectsVolumeInput = document.querySelector("#effects-volume");
const effectsVolumeValue = document.querySelector("#effects-volume-value");
const musicVolumeInput = document.querySelector("#music-volume");
const musicVolumeValue = document.querySelector("#music-volume-value");
const audioSettingsStatus = document.querySelector("#audio-settings-status");
const testEffectButton = document.querySelector("#test-effect");
const audioSettingsStorageKey = "proyecto24:audio-ajustes";
const defaultAudioSettings = {
    effectsEnabled: true,
    effectsVolume: 0.2,
    musicVolume: 0.5,
    loopEnabled: false,
};
const soundEffectFiles = {
    select: "audio/sfx/1-MenuSelect.wav",
    activate: "audio/sfx/2-MenuOn.wav",
    deactivate: "audio/sfx/3-MenuOff.wav",
    save: "audio/sfx/4-MenuSave.wav",
    reward: "audio/sfx/5-VibraphoneChord.mp3",
};
const soundEffectPlayers = new Map();
const audioSettings = loadAudioSettings();

effectsEnabledInput.checked = audioSettings.effectsEnabled;
effectsVolumeInput.value = String(Math.round(audioSettings.effectsVolume * 100));
musicVolumeInput.value = String(Math.round(audioSettings.musicVolume * 100));
musicPlayer.volume = audioSettings.musicVolume;
musicPlayer.loop = audioSettings.loopEnabled;
updateMusicLoopButton();
updateAudioVolumeLabels();
updateMusicProgress();

function loadAudioSettings() {
    try {
        const savedSettings = localStorage.getItem(audioSettingsStorageKey);
        if (!savedSettings) {
            return { ...defaultAudioSettings };
        }

        const parsedSettings = JSON.parse(savedSettings);
        return {
            effectsEnabled: typeof parsedSettings.effectsEnabled === "boolean"
                ? parsedSettings.effectsEnabled
                : defaultAudioSettings.effectsEnabled,
            effectsVolume: normalizeAudioVolume(parsedSettings.effectsVolume, defaultAudioSettings.effectsVolume),
            musicVolume: normalizeAudioVolume(parsedSettings.musicVolume, defaultAudioSettings.musicVolume),
            loopEnabled: typeof parsedSettings.loopEnabled === "boolean"
                ? parsedSettings.loopEnabled
                : defaultAudioSettings.loopEnabled,
        };
    } catch (error) {
        audioSettingsStatus.textContent = "No se pudieron cargar los ajustes de audio.";
        audioSettingsStatus.classList.add("is-error");
        console.error("No se pudieron cargar los ajustes de audio.", error);
        return { ...defaultAudioSettings };
    }
}

function normalizeAudioVolume(value, fallback) {
    if (typeof value !== "number" || !Number.isFinite(value)) {
        return fallback;
    }
    return Math.min(1, Math.max(0, value));
}

function updateAudioVolumeLabels() {
    effectsVolumeValue.value = `${effectsVolumeInput.value}%`;
    musicVolumeValue.value = `${musicVolumeInput.value}%`;
}

function updateAudioSettingsFromControls() {
    audioSettings.effectsEnabled = effectsEnabledInput.checked;
    audioSettings.effectsVolume = Number(effectsVolumeInput.value) / 100;
    audioSettings.musicVolume = Number(musicVolumeInput.value) / 100;
    musicPlayer.volume = audioSettings.musicVolume;
    updateAudioVolumeLabels();
}

function saveAudioSettings(playConfirmation = false) {
    updateAudioSettingsFromControls();
    try {
        localStorage.setItem(audioSettingsStorageKey, JSON.stringify(audioSettings));
        audioSettingsStatus.textContent = "Ajustes guardados en este dispositivo.";
        audioSettingsStatus.classList.remove("is-error");
        if (playConfirmation) {
            playSoundEffect("save");
        }
        return true;
    } catch (error) {
        audioSettingsStatus.textContent = "No se pudieron guardar los ajustes de audio.";
        audioSettingsStatus.classList.add("is-error");
        console.error("No se pudieron guardar los ajustes de audio.", error);
        return false;
    }
}

function setMusicStatus(message, isError = false) {
    musicStatus.textContent = message;
    musicStatus.classList.toggle("is-error", isError);
}

function formatMusicTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) {
        return "0:00";
    }

    const wholeSeconds = Math.floor(seconds);
    const minutes = Math.floor(wholeSeconds / 60);
    const remainingSeconds = String(wholeSeconds % 60).padStart(2, "0");
    return `${minutes}:${remainingSeconds}`;
}

function updateMusicProgress() {
    const duration = musicPlayer.duration;
    const hasDuration = Number.isFinite(duration) && duration > 0;
    const currentTime = Number.isFinite(musicPlayer.currentTime) ? musicPlayer.currentTime : 0;

    musicProgress.disabled = !hasDuration || !musicPlayer.hasAttribute("src");
    musicProgress.max = hasDuration ? String(duration) : "0";
    musicProgress.value = hasDuration ? String(Math.min(currentTime, duration)) : "0";
    musicCurrentTime.textContent = formatMusicTime(currentTime);
    musicDuration.textContent = formatMusicTime(duration);
    musicProgress.setAttribute(
        "aria-valuetext",
        `${formatMusicTime(currentTime)} de ${formatMusicTime(duration)}`,
    );
}

function updateMusicPlaybackState() {
    const isPlaying = !musicPlayer.paused && !musicPlayer.ended;
    musicPlayToggle.classList.toggle("is-playing", isPlaying);
    musicPlayToggle.setAttribute("aria-label", isPlaying ? "Pausar música" : "Reproducir música");
    musicPlayerShell.classList.toggle("is-playing", isPlaying);
}

function updateMusicLoopButton() {
    musicLoopToggle.setAttribute("aria-pressed", String(musicPlayer.loop));
    musicLoopToggle.classList.toggle("is-active", musicPlayer.loop);
}

function playSoundEffect(name) {
    if (!audioSettings.effectsEnabled || audioSettings.effectsVolume === 0) {
        return;
    }

    const source = soundEffectFiles[name];
    if (!source) {
        throw new Error(`No existe el efecto de sonido "${name}".`);
    }

    let player = soundEffectPlayers.get(name);
    if (!player) {
        player = new Audio(source);
        player.preload = "auto";
        soundEffectPlayers.set(name, player);
    }

    player.currentTime = 0;
    player.volume = audioSettings.effectsVolume;
    const playback = player.play();
    if (playback && typeof playback.catch === "function") {
        playback.catch((error) => {
            audioSettingsStatus.textContent = "No se pudo reproducir el efecto de sonido.";
            audioSettingsStatus.classList.add("is-error");
            console.error(`No se pudo reproducir el efecto "${name}".`, error);
        });
    }
}

// Normaliza tildes y mayúsculas para que la búsqueda encuentre coincidencias naturales.
function normalizeText(text) {
    return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

// Dibuja las tarjetas del catálogo y actualiza el contador y el estado sin resultados.
function renderSubjects(query = "") {
    const normalizedQuery = normalizeText(query.trim());
    const matchingSubjects = subjects.filter((subject) =>
        normalizeText(subject).includes(normalizedQuery),
    );

    subjectGrid.replaceChildren();
    matchingSubjects.forEach((subject) => {
        const card = document.createElement("button");
        card.className = "subject-card";
        card.type = "button";
        card.setAttribute("aria-label", `Abrir unidades de ${subject}`);

        const title = document.createElement("strong");
        title.textContent = subject;

        const linkText = document.createElement("span");
        linkText.className = "card-link";
        linkText.textContent = "Ver unidades";

        card.append(title, linkText);
        card.addEventListener("click", () => {
            playSoundEffect("activate");
            openSubject(subject);
        });
        subjectGrid.append(card);
    });

    resultsCount.textContent = `${matchingSubjects.length} ${
        matchingSubjects.length === 1 ? "materia" : "materias"
    }`;
    emptyResults.hidden = matchingSubjects.length > 0;
}

// Crea los apuntes por unidad; JS y CSS adaptan el panel flotante a la pantalla.
function createUnitNote(subject, unitNumber) {
    const editor = document.createElement("details");
    editor.className = "note-editor";

    const toggle = document.createElement("summary");
    toggle.className = "note-toggle";
    toggle.setAttribute("aria-label", `Apuntes de ${subject}, unidad ${unitNumber}`);
    toggle.textContent = "Apuntes";

    const content = document.createElement("div");
    content.className = "note-content";

    const panelHeader = document.createElement("div");
    panelHeader.className = "note-panel-header";

    const dragHandle = document.createElement("div");
    dragHandle.className = "note-drag-handle";
    dragHandle.tabIndex = 0;
    dragHandle.setAttribute("role", "group");
    dragHandle.setAttribute("aria-keyshortcuts", "ArrowLeft ArrowRight ArrowUp ArrowDown");
    dragHandle.setAttribute(
        "aria-label",
        `Mover apuntes de ${subject}, unidad ${unitNumber}. Usa las flechas para mover el panel.`,
    );

    const panelTitle = document.createElement("strong");
    panelTitle.className = "note-panel-title";
    panelTitle.textContent = `${subject} · Unidad ${unitNumber}`;

    const moveHint = document.createElement("span");
    moveHint.className = "note-move-hint";
    moveHint.textContent = "Arrastra o usa las flechas para mover";
    dragHandle.append(panelTitle, moveHint);

    const positionStatus = document.createElement("p");
    positionStatus.className = "note-position-status";
    positionStatus.setAttribute("role", "status");
    positionStatus.setAttribute("aria-live", "polite");

    const closeButton = document.createElement("button");
    closeButton.className = "note-close";
    closeButton.type = "button";
    closeButton.textContent = "Cerrar";
    closeButton.setAttribute("aria-label", `Cerrar apuntes de ${subject}, unidad ${unitNumber}`);
    closeButton.addEventListener("click", () => {
        playSoundEffect("deactivate");
        if (editor.classList.contains("is-floating")) {
            saveNotePanelPosition(editor);
        }
        editor.open = false;
        toggle.focus();
    });
    toggle.addEventListener("click", () => {
        if (editor.open && editor.classList.contains("is-floating")) {
            saveNotePanelPosition(editor);
        }
        playSoundEffect(editor.open ? "deactivate" : "activate");
    });

    panelHeader.append(dragHandle, closeButton);

    const noteId = `note-${normalizeText(subject).replace(/[^a-z0-9]+/g, "-")}-${unitNumber}`;
    const storageKey = `proyecto24:nota:${normalizeText(subject)}:${unitNumber}`;
    const label = document.createElement("label");
    label.className = "note-label";
    label.htmlFor = noteId;
    label.textContent = "Apuntes de la unidad";

    const textarea = document.createElement("textarea");
    textarea.id = noteId;
    textarea.rows = 3;
    textarea.placeholder = "Escribe aquí tus notas...";

    const status = document.createElement("p");
    status.className = "note-status";
    status.setAttribute("aria-live", "polite");

    try {
        textarea.value = localStorage.getItem(storageKey) ?? "";
        status.textContent = "Tus notas se guardan automáticamente en este dispositivo.";
    } catch (error) {
        textarea.disabled = true;
        status.classList.add("note-status-error");
        status.textContent = "No se pudo acceder al almacenamiento local; tus notas están desactivadas.";
        console.error("No se pudieron cargar las notas locales.", error);
    }

    textarea.addEventListener("input", () => {
        try {
            localStorage.setItem(storageKey, textarea.value);
            status.classList.remove("note-status-error");
            status.textContent = "Nota guardada en este dispositivo.";
        } catch (error) {
            status.classList.add("note-status-error");
            status.textContent = "No se pudo guardar la nota. Comprueba los permisos de almacenamiento.";
            console.error("No se pudo guardar la nota local.", error);
        }
    });

    dragHandle.addEventListener("pointerdown", (event) => {
        if (!editor.classList.contains("is-floating") || event.button !== 0) {
            return;
        }

        const bounds = content.getBoundingClientRect();
        const dragState = {
            pointerId: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            left: bounds.left,
            top: bounds.top,
            moved: false,
        };
        dragHandle.setPointerCapture(event.pointerId);

        function movePanel(moveEvent) {
            if (moveEvent.pointerId !== dragState.pointerId) {
                return;
            }

            const deltaX = moveEvent.clientX - dragState.startX;
            const deltaY = moveEvent.clientY - dragState.startY;
            if (Math.abs(deltaX) > 4 || Math.abs(deltaY) > 4) {
                dragState.moved = true;
            }
            if (!dragState.moved) {
                return;
            }

            moveEvent.preventDefault();
            content.style.left = `${dragState.left + deltaX}px`;
            content.style.top = `${dragState.top + deltaY}px`;
            constrainNotePanel(editor);
        }

        function finishMovingPanel(endEvent) {
            if (endEvent.pointerId !== dragState.pointerId) {
                return;
            }

            if (dragHandle.hasPointerCapture(endEvent.pointerId)) {
                dragHandle.releasePointerCapture(endEvent.pointerId);
            }
            if (dragState.moved) {
                saveNotePanelPosition(editor);
            }
            dragHandle.removeEventListener("pointermove", movePanel);
            dragHandle.removeEventListener("pointerup", finishMovingPanel);
            dragHandle.removeEventListener("pointercancel", finishMovingPanel);
        }

        dragHandle.addEventListener("pointermove", movePanel);
        dragHandle.addEventListener("pointerup", finishMovingPanel);
        dragHandle.addEventListener("pointercancel", finishMovingPanel);
    });

    dragHandle.addEventListener("keydown", (event) => {
        if (!editor.classList.contains("is-floating")) {
            return;
        }

        const directions = {
            ArrowLeft: [-24, 0],
            ArrowRight: [24, 0],
            ArrowUp: [0, -24],
            ArrowDown: [0, 24],
        };
        const direction = directions[event.key];
        if (!direction) {
            return;
        }

        event.preventDefault();
        const bounds = content.getBoundingClientRect();
        content.style.left = `${bounds.left + direction[0]}px`;
        content.style.top = `${bounds.top + direction[1]}px`;
        constrainNotePanel(editor);
        saveNotePanelPosition(editor);
    });

    content.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            editor.open = false;
            toggle.focus();
        }
    });

    content.addEventListener("pointerup", (event) => {
        if (event.target !== content || !editor.classList.contains("is-floating")) {
            return;
        }

        constrainNotePanel(editor);
        saveNotePanelPosition(editor);
    });

    editor.addEventListener("toggle", () => {
        if (editor.open) {
            openNotePanel(editor);
        } else {
            resetNotePanelLayout(editor);
        }
    });

    content.append(panelHeader, positionStatus, label, textarea, status);
    editor.append(toggle, content);
    return editor;
}

// Abre un solo panel y restaura su última posición, o lo inicia junto al botón de la unidad.
function openNotePanel(editor) {
    document.querySelectorAll(".note-editor[open]").forEach((openEditor) => {
        if (openEditor !== editor) {
            if (openEditor.classList.contains("is-floating")) {
                saveNotePanelPosition(openEditor);
            }
            openEditor.open = false;
            resetNotePanelLayout(openEditor);
        }
    });

    if (window.matchMedia("(max-width: 760px)").matches) {
        resetNotePanelLayout(editor);
        return;
    }

    editor.classList.add("is-floating");
    const toggle = editor.querySelector(".note-toggle");
    const content = editor.querySelector(".note-content");
    const toggleBounds = toggle.getBoundingClientRect();
    const savedPosition = loadNotePanelPosition(editor);
    content.style.left = `${savedPosition ? savedPosition.left : toggleBounds.left}px`;
    content.style.top = `${savedPosition ? savedPosition.top : toggleBounds.bottom + 8}px`;
    if (savedPosition && Number.isFinite(savedPosition.width)) {
        content.style.width = `${savedPosition.width}px`;
    }
    if (savedPosition && Number.isFinite(savedPosition.height)) {
        content.style.height = `${savedPosition.height}px`;
    }
    if (constrainNotePanel(editor) && savedPosition) {
        saveNotePanelPosition(editor);
    }
}

// Recupera la última posición global del widget; los apuntes mantienen su almacenamiento independiente.
function loadNotePanelPosition(editor) {
    try {
        const savedPosition = localStorage.getItem(notePositionStorageKey);
        if (savedPosition === null) {
            return null;
        }

        const position = JSON.parse(savedPosition);
        if (
            !position
            || !Number.isFinite(position.left)
            || !Number.isFinite(position.top)
        ) {
            throw new TypeError("La posición guardada no tiene coordenadas válidas.");
        }
        return {
            left: position.left,
            top: position.top,
            width: Number.isFinite(position.width) && position.width > 0 ? position.width : undefined,
            height: Number.isFinite(position.height) && position.height > 0 ? position.height : undefined,
        };
    } catch (error) {
        reportNotePositionError(
            editor,
            "No se pudo recuperar la posición; el panel se abrirá junto a su unidad.",
            error,
        );
        return null;
    }
}

// Guarda la ubicación ya limitada a la pantalla actual para poder restaurarla después.
function saveNotePanelPosition(editor) {
    const bounds = editor.querySelector(".note-content").getBoundingClientRect();
    try {
        localStorage.setItem(
            notePositionStorageKey,
            JSON.stringify({
                left: Math.round(bounds.left),
                top: Math.round(bounds.top),
                width: Math.round(bounds.width),
                height: Math.round(bounds.height),
            }),
        );
        const status = editor.querySelector(".note-position-status");
        status.classList.remove("note-status-error");
        status.textContent = "";
    } catch (error) {
        reportNotePositionError(
            editor,
            "No se pudo recordar la posición de los apuntes en este dispositivo.",
            error,
        );
    }
}

// Informa de los errores de almacenamiento de posición sin bloquear el uso del panel.
function reportNotePositionError(editor, message, error) {
    const status = editor.querySelector(".note-position-status");
    status.classList.add("note-status-error");
    status.textContent = message;
    console.error("No se pudo guardar o recuperar la posición de los apuntes.", error);
}

// Mantiene el panel visible y por encima del reproductor fijo de la página.
function constrainNotePanel(editor) {
    const content = editor.querySelector(".note-content");
    const margin = 12;
    const musicTop = musicPlayerShell.getBoundingClientRect().top;
    content.style.maxHeight = `${Math.max(140, musicTop - margin * 2)}px`;

    const bounds = content.getBoundingClientRect();
    const maxLeft = Math.max(margin, window.innerWidth - bounds.width - margin);
    const maxTop = Math.max(margin, musicTop - bounds.height - margin);
    const savedLeft = Number.parseFloat(content.style.left);
    const savedTop = Number.parseFloat(content.style.top);
    const left = Number.isFinite(savedLeft) ? savedLeft : bounds.left;
    const top = Number.isFinite(savedTop) ? savedTop : bounds.top;
    const constrainedLeft = Math.min(Math.max(left, margin), maxLeft);
    const constrainedTop = Math.min(Math.max(top, margin), maxTop);
    content.style.left = `${constrainedLeft}px`;
    content.style.top = `${constrainedTop}px`;
    return constrainedLeft !== left || constrainedTop !== top;
}

// Al cambiar el tamaño/orientación, adapta los paneles abiertos o los devuelve al flujo móvil.
function updateOpenNotePanels() {
    document.querySelectorAll(".note-editor[open]").forEach((editor) => {
        if (!editor.open) {
            return;
        }

        if (window.matchMedia("(max-width: 760px)").matches) {
            resetNotePanelLayout(editor);
        } else if (editor.classList.contains("is-floating")) {
            if (constrainNotePanel(editor)) {
                saveNotePanelPosition(editor);
            }
        } else {
            openNotePanel(editor);
        }
    });
}

// Limpia los estilos temporales; la posición persistida se mantiene para la próxima apertura.
function resetNotePanelLayout(editor) {
    editor.classList.remove("is-floating");
    const content = editor.querySelector(".note-content");
    content.style.removeProperty("left");
    content.style.removeProperty("top");
    content.style.removeProperty("width");
    content.style.removeProperty("height");
    content.style.removeProperty("max-height");
    content.style.removeProperty("overflow-y");
    content.style.removeProperty("overflow");
}

// Convierte ejemplos de código en elementos de texto para mostrarlos sin interpretarlos como HTML.
function createCodeExample(example) {
    const exampleSection = document.createElement("div");
    exampleSection.className = "topic-example";

    const label = document.createElement("h4");
    label.textContent = example.language;

    const code = document.createElement("code");
    code.textContent = example.code;
    const pre = document.createElement("pre");
    pre.append(code);

    exampleSection.append(label, pre);
    return exampleSection;
}

// Presenta cada tema como una lección plegable con explicación, ejemplos y práctica.
function createTopic(topic) {
    const article = document.createElement("details");
    article.className = "topic-details";

    const heading = document.createElement("summary");
    heading.textContent = topic.title;
    heading.addEventListener("click", () => {
        playSoundEffect(article.open ? "deactivate" : "activate");
    });
    article.append(heading);

    const explanation = document.createElement("p");
    explanation.textContent = topic.explanation;
    article.append(explanation);

    if (topic.examples) {
        const examples = document.createElement("div");
        examples.className = "topic-examples";
        topic.examples.forEach((example) => examples.append(createCodeExample(example)));
        article.append(examples);
    }

    if (topic.practice) {
        const practice = document.createElement("p");
        practice.className = "topic-practice";
        practice.textContent = `Practica: ${topic.practice}`;
        article.append(practice);
    }

    if (topic.activities) {
        const activities = document.createElement("ol");
        topic.activities.forEach((activity) => {
            const item = document.createElement("li");
            item.textContent = activity;
            activities.append(item);
        });
        article.append(activities);
    }

    return article;
}

// Abre una materia y muestra su temario; las materias aún no desarrolladas conservan su vista inicial.
function openSubject(subject) {
    detailTitle.textContent = subject;
    unitList.replaceChildren();

    const units = subject === "Programación" ? programmingUnits : null;
    const unitCount = units ? units.length : 3;

    for (let unitNumber = 1; unitNumber <= unitCount; unitNumber += 1) {
        const unitContent = units ? units[unitNumber - 1] : null;
        const unit = document.createElement("article");
        unit.className = "unit-card";

        const heading = document.createElement("h3");
        heading.textContent = unitContent ? unitContent.title : `Unidad ${unitNumber}`;

        const description = document.createElement("p");
        description.textContent = unitContent
            ? unitContent.description
            : "Aquí podrás añadir temas, recursos y actividades.";

        unit.append(heading, description);
        if (unitContent) {
            const topics = document.createElement("div");
            topics.className = "topic-list";
            unitContent.topics.forEach((topic) => topics.append(createTopic(topic)));
            unit.append(topics);
        }
        unit.append(createUnitNote(subject, unitNumber));
        unitList.append(unit);
    }

    subjectsSection.hidden = true;
    subjectDetail.hidden = false;
    detailTitle.focus();
    window.scrollTo({
        top: 0,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
}

// Regresa al catálogo y devuelve el foco al buscador para facilitar la navegación con teclado.
function showSubjects() {
    playSoundEffect("deactivate");
    subjectDetail.hidden = true;
    subjectsSection.hidden = false;
    searchInput.focus();
    window.scrollTo({
        top: subjectsSection.offsetTop,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
}

// Conecta los controles de navegación, tema visual y reproducción de audio.
searchInput.addEventListener("input", () => renderSubjects(searchInput.value));
backButton.addEventListener("click", showSubjects);
window.addEventListener("resize", updateOpenNotePanels);
window.matchMedia("(max-width: 760px)").addEventListener("change", updateOpenNotePanels);

themeSelect.addEventListener("change", () => {
    playSoundEffect("select");
    document.documentElement.dataset.theme = themeSelect.value;
});

trackSelect.addEventListener("change", () => {
    playSoundEffect("select");
    if (!trackSelect.value) {
        musicPlayer.pause();
        musicPlayer.removeAttribute("src");
        musicPlayer.load();
        currentTrackName.textContent = "Selecciona una pista";
        musicPlayToggle.disabled = true;
        setMusicStatus("La música es opcional; elige una pista para comenzar.");
        updateMusicProgress();
        return;
    }

    musicPlayer.pause();
    musicPlayer.src = trackSelect.value;
    musicPlayer.load();
    currentTrackName.textContent = trackSelect.selectedOptions[0].textContent.trim();
    musicPlayToggle.disabled = false;
    setMusicStatus("Pista lista. Presiona reproducir para comenzar.");
    updateMusicProgress();
});

musicPlayToggle.addEventListener("click", () => {
    if (!musicPlayer.hasAttribute("src")) {
        return;
    }

    if (musicPlayer.paused) {
        const playback = musicPlayer.play();
        if (playback && typeof playback.catch === "function") {
            playback.catch((error) => {
                setMusicStatus("No se pudo reproducir esta pista. Comprueba que el archivo esté disponible.", true);
                updateMusicPlaybackState();
                console.error("No se pudo reproducir la pista seleccionada.", error);
            });
        }
        return;
    }

    musicPlayer.pause();
});

musicLoopToggle.addEventListener("click", () => {
    musicPlayer.loop = !musicPlayer.loop;
    audioSettings.loopEnabled = musicPlayer.loop;
    updateMusicLoopButton();
    saveAudioSettings(true);
});

musicProgress.addEventListener("input", () => {
    if (!Number.isFinite(musicPlayer.duration)) {
        return;
    }

    musicPlayer.currentTime = Number(musicProgress.value);
    updateMusicProgress();
});

musicPlayer.addEventListener("play", updateMusicPlaybackState);
musicPlayer.addEventListener("pause", () => {
    updateMusicPlaybackState();
    if (musicPlayer.hasAttribute("src") && !musicPlayer.ended) {
        setMusicStatus("Reproducción pausada.");
    }
});
musicPlayer.addEventListener("playing", () => setMusicStatus("Reproduciendo ahora."));
musicPlayer.addEventListener("ended", () => {
    updateMusicPlaybackState();
    if (!musicPlayer.loop) {
        setMusicStatus("La pista terminó.");
    }
});
musicPlayer.addEventListener("timeupdate", updateMusicProgress);
musicPlayer.addEventListener("loadedmetadata", updateMusicProgress);
musicPlayer.addEventListener("durationchange", updateMusicProgress);

effectsEnabledInput.addEventListener("change", () => saveAudioSettings(true));
effectsVolumeInput.addEventListener("input", () => {
    updateAudioSettingsFromControls();
    audioSettingsStatus.textContent = "Suelta el control para guardar los cambios.";
    audioSettingsStatus.classList.remove("is-error");
});
effectsVolumeInput.addEventListener("change", () => saveAudioSettings(true));
musicVolumeInput.addEventListener("input", () => {
    updateAudioSettingsFromControls();
    audioSettingsStatus.textContent = "Suelta el control para guardar los cambios.";
    audioSettingsStatus.classList.remove("is-error");
});
musicVolumeInput.addEventListener("change", () => saveAudioSettings(true));
testEffectButton.addEventListener("click", () => playSoundEffect("select"));

musicPlayer.addEventListener("error", () => {
    setMusicStatus("No se pudo cargar esta pista. Comprueba que el archivo esté disponible.", true);
});

// Dibuja el catálogo cuando el documento ya está listo (el script se carga con defer).
renderSubjects();
