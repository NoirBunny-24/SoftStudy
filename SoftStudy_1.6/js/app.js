// CATÁLOGO: orden de presentación de las materias.
const subjects = ["Física", "Matemáticas", "Programación", "Inglés", "Francés"];
const notePositionStorageKey = "proyecto24:nota-posicion";

// CONTENIDO: los archivos de js/data/ mantienen temarios y exámenes separados por materia.
const subjectUnits = window.SoftStudyContent;
const subjectExamQuestions = window.SoftStudyExamQuestions || {};
const questionsPerExam = 10;
let activeSubject = null;
let activeExamQuestions = [];

/*
 * Mejoras pendientes (se mantienen fuera del alcance del temario actual):
 * - Guía de bienvenida opcional con personaje: crear diálogos reutilizables desde datos para explicar
 *   paletas, búsqueda, materias, apuntes y música; permitir avanzar con botones/teclado, cerrar y
 *   desactivar desde Ajustes, guardando la preferencia. Añadir consejos por materia y frases motivadoras.
 *   Revisar las imágenes de img/Shimeji para elegir una pose antes de integrarla.
 * - Materias: permitir agregar/editar y conservar el catálogo en localStorage.
 * - Apuntes: evaluar si conviene recordar el estado abierto/cerrado sin abrirlos por defecto.
 * - Exámenes: agregar dificultad, niveles, temporizador, calificaciones/estrellas y compartir resultados.
 * - Música: agregar repetición de pista/lista, controles de lista y selección de MP3 del usuario.
 *   Una web estática no puede explorar ni escribir en la carpeta del proyecto sin permiso explícito:
 *   IndexedDB permitiría conservar archivos en este navegador; compartirlos requiere un servidor.
 * - Accesibilidad y diseño adaptable: probar navegación por teclado y pantallas pequeñas al crecer.
 */

// REFERENCIAS AL HTML: elementos usados por la navegación, las materias y el reproductor.
const subjectGrid = document.querySelector("#subject-grid");
const searchInput = document.querySelector("#subject-search");
const searchLabel = document.querySelector("#search-label");
const resultsCount = document.querySelector("#results-count");
const emptyResults = document.querySelector("#empty-results");
const subjectsSection = document.querySelector(".subjects-section");
const subjectDetail = document.querySelector("#subject-detail");
const detailTitle = document.querySelector("#detail-title");
const topicResultsCount = document.querySelector("#topic-results-count");
const emptyTopicResults = document.querySelector("#empty-topic-results");
const unitList = document.querySelector("#unit-list");
const backButton = document.querySelector("#back-to-subjects");
const subjectExamSection = document.querySelector("#subject-exam");
const examTitle = document.querySelector("#exam-title");
const examStartButton = document.querySelector("#exam-start");
const examForm = document.querySelector("#exam-form");
const examQuestionsContainer = document.querySelector("#exam-questions");
const examStatus = document.querySelector("#exam-status");
const examSubmitButton = document.querySelector("#exam-submit");
const examRetryButton = document.querySelector("#exam-retry");
const examResult = document.querySelector("#exam-result");
const brandLink = document.querySelector(".brand");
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
// AUDIO: preferencias, pistas disponibles y funciones del reproductor.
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

// CATÁLOGO Y BÚSQUEDA: filtrado y creación de las tarjetas de materia.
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

// Cambia el propósito visible de la misma búsqueda según la vista activa.
function updateSearchPrompt(subject = null) {
    const isTopicSearch = subject !== null;
    searchLabel.textContent = isTopicSearch ? `Buscar tema en ${subject}` : "Buscar materia";
    searchInput.placeholder = isTopicSearch
        ? "Prueba con un concepto o palabra clave"
        : "Prueba con Física o Programación";
    searchInput.setAttribute(
        "aria-label",
        isTopicSearch ? `Buscar temas de ${subject}` : "Buscar materia",
    );
}

// Incluye el contenido de la lección para que la búsqueda encuentre conceptos y no solo títulos.
function getSearchableTopicText(topic, unit) {
    const searchableParts = [
        unit.title,
        unit.description,
        topic.title,
        topic.explanation,
        topic.practice,
    ];

    if (topic.examples) {
        topic.examples.forEach((example) => searchableParts.push(example.language, example.code));
    }
    if (topic.activities) {
        searchableParts.push(...topic.activities);
    }

    return normalizeText(searchableParts.filter(Boolean).join(" "));
}

// APUNTES: edición local por materia y unidad, más gestión de su panel flotante.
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

// LECCIONES Y NAVEGACIÓN: renderizado seguro de temas, ejemplos y unidades.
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

// LECCIONES: muestra solo las unidades y temas que coinciden con la búsqueda actual.
function renderSubjectUnits(subject, query = "") {
    const normalizedQuery = normalizeText(query.trim());
    const units = subjectUnits[subject] || null;
    const unitCount = units ? units.length : 3;
    let matchingTopicCount = 0;

    unitList.replaceChildren();
    for (let unitNumber = 1; unitNumber <= unitCount; unitNumber += 1) {
        const unitContent = units ? units[unitNumber - 1] : null;
        let matchingTopics = unitContent ? unitContent.topics : [];

        if (normalizedQuery && unitContent) {
            matchingTopics = matchingTopics.filter((topic) =>
                getSearchableTopicText(topic, unitContent).includes(normalizedQuery),
            );
        }
        if (normalizedQuery && matchingTopics.length === 0) {
            continue;
        }

        matchingTopicCount += matchingTopics.length;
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
            matchingTopics.forEach((topic) => topics.append(createTopic(topic)));
            unit.append(topics);
        }
        unit.append(createUnitNote(subject, unitNumber));
        unitList.append(unit);
    }

    topicResultsCount.textContent = `${matchingTopicCount} ${
        matchingTopicCount === 1 ? "tema encontrado" : "temas encontrados"
    }`;
    topicResultsCount.hidden = !normalizedQuery;
    emptyTopicResults.hidden = !normalizedQuery || matchingTopicCount > 0;
    subjectExamSection.hidden = Boolean(normalizedQuery);
}

// Mezcla el orden de las preguntas para que cada intento se presente de forma distinta.
function shuffleItems(items) {
    const shuffledItems = items.slice();
    for (let index = shuffledItems.length - 1; index > 0; index -= 1) {
        const swapIndex = Math.floor(Math.random() * (index + 1));
        [shuffledItems[index], shuffledItems[swapIndex]] = [
            shuffledItems[swapIndex],
            shuffledItems[index],
        ];
    }
    return shuffledItems;
}

// EXÁMENES: prepara diez preguntas y guarda la selección para calificarla al final.
function startSubjectExam() {
    if (!activeSubject) {
        return;
    }

    const availableQuestions = subjectExamQuestions[activeSubject];
    if (!Array.isArray(availableQuestions) || availableQuestions.length < questionsPerExam) {
        examStatus.textContent = "Este examen todavía no tiene suficientes preguntas.";
        examStatus.classList.add("is-error");
        console.error(`El examen de ${activeSubject} no tiene ${questionsPerExam} preguntas.`);
        return;
    }

    activeExamQuestions = shuffleItems(availableQuestions).slice(0, questionsPerExam);
    examQuestionsContainer.replaceChildren();
    activeExamQuestions.forEach((question, questionIndex) => {
        const fieldset = document.createElement("fieldset");
        fieldset.className = "exam-question";

        const legend = document.createElement("legend");
        legend.textContent = `${questionIndex + 1}. ${question.prompt}`;
        fieldset.append(legend);

        question.options.forEach((option, optionIndex) => {
            const optionId = `exam-question-${questionIndex}-option-${optionIndex}`;
            const label = document.createElement("label");
            label.className = "exam-option";
            label.htmlFor = optionId;

            const input = document.createElement("input");
            input.id = optionId;
            input.type = "radio";
            input.name = `question-${questionIndex}`;
            input.value = String(optionIndex);
            input.required = true;

            const optionText = document.createElement("span");
            optionText.textContent = option;
            label.append(input, optionText);
            fieldset.append(label);
        });

        examQuestionsContainer.append(fieldset);
    });

    examStartButton.hidden = true;
    examForm.hidden = false;
    examSubmitButton.disabled = false;
    examRetryButton.hidden = true;
    examResult.hidden = true;
    examStatus.textContent = "";
    examStatus.classList.remove("is-error");
    searchInput.disabled = true;
    examQuestionsContainer.querySelector("input").focus();
}

function showExamResult(answers, correctCount) {
    const percentage = Math.round((correctCount / activeExamQuestions.length) * 100);
    const heading = document.createElement("h3");
    heading.textContent = "Resultado del examen";

    const score = document.createElement("p");
    score.className = "exam-score";
    score.textContent = `Respondiste correctamente ${correctCount} de ${
        activeExamQuestions.length
    } preguntas (${percentage} %).`;

    const reviewHeading = document.createElement("h4");
    reviewHeading.textContent = "Revisión de respuestas";
    const reviewList = document.createElement("ol");
    reviewList.className = "exam-review";

    activeExamQuestions.forEach((question, questionIndex) => {
        const selectedIndex = Number(answers[questionIndex]);
        const isCorrect = selectedIndex === question.answer;
        const item = document.createElement("li");
        item.className = `exam-review-item ${isCorrect ? "is-correct" : "is-incorrect"}`;

        const prompt = document.createElement("strong");
        prompt.textContent = question.prompt;
        const selectedAnswer = document.createElement("p");
        selectedAnswer.textContent = `Tu respuesta: ${question.options[selectedIndex]}`;
        const correctAnswer = document.createElement("p");
        correctAnswer.textContent = `Respuesta correcta: ${question.options[question.answer]}`;
        const explanation = document.createElement("p");
        explanation.textContent = question.explanation;

        item.append(prompt, selectedAnswer, correctAnswer, explanation);
        reviewList.append(item);
    });

    examResult.replaceChildren(heading, score, reviewHeading, reviewList);
    examResult.hidden = false;
}

function gradeSubjectExam(event) {
    event.preventDefault();
    const formData = new FormData(examForm);
    const answers = activeExamQuestions.map((question, index) => formData.get(`question-${index}`));
    const unansweredIndex = answers.findIndex((answer) => answer === null);

    if (unansweredIndex !== -1) {
        examStatus.textContent = `Contesta las ${questionsPerExam} preguntas antes de calificar.`;
        examStatus.classList.add("is-error");
        document.querySelector(`#exam-question-${unansweredIndex}-option-0`).focus();
        return;
    }

    const correctCount = activeExamQuestions.reduce(
        (total, question, index) => total + (Number(answers[index]) === question.answer ? 1 : 0),
        0,
    );
    showExamResult(answers, correctCount);
    examStatus.textContent = "Examen calificado. Revisa tus respuestas y explicaciones.";
    examStatus.classList.remove("is-error");
    examQuestionsContainer.querySelectorAll("input").forEach((input) => {
        input.disabled = true;
    });
    examSubmitButton.disabled = true;
    examRetryButton.hidden = false;
    searchInput.disabled = false;
}

// Abre una materia y prepara la búsqueda de temas y su examen.
function openSubject(subject) {
    activeSubject = subject;
    searchInput.value = "";
    searchInput.disabled = false;
    updateSearchPrompt(subject);
    detailTitle.textContent = subject;
    examTitle.textContent = `Examen de ${subject}`;
    subjectExamSection.hidden = false;
    examStartButton.hidden = false;
    examForm.hidden = true;
    examQuestionsContainer.replaceChildren();
    examStatus.textContent = "";
    examStatus.classList.remove("is-error");
    examSubmitButton.disabled = false;
    examRetryButton.hidden = true;
    examResult.replaceChildren();
    examResult.hidden = true;
    activeExamQuestions = [];

    renderSubjectUnits(subject);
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
    activeSubject = null;
    searchInput.value = "";
    searchInput.disabled = false;
    updateSearchPrompt();
    subjectDetail.hidden = true;
    subjectsSection.hidden = false;
    topicResultsCount.hidden = true;
    emptyTopicResults.hidden = true;
    subjectExamSection.hidden = true;
    renderSubjects();
    searchInput.focus();
    window.scrollTo({
        top: subjectsSection.offsetTop,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
}

// EVENTOS: conecta los controles de navegación, tema visual y reproducción de audio.
brandLink.addEventListener("click", () => playSoundEffect("select"));
searchInput.addEventListener("input", () => {
    if (activeSubject) {
        renderSubjectUnits(activeSubject, searchInput.value);
        return;
    }
    renderSubjects(searchInput.value);
});
backButton.addEventListener("click", showSubjects);
examStartButton.addEventListener("click", startSubjectExam);
examForm.addEventListener("submit", gradeSubjectExam);
examRetryButton.addEventListener("click", startSubjectExam);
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
