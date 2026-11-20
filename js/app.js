const subjects = [
    "Física",
    "Matemáticas",
    "Programación",
    "Inglés",
];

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

function normalizeText(text) {
    return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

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
        card.addEventListener("click", () => openSubject(subject));
        subjectGrid.append(card);
    });

    resultsCount.textContent = `${matchingSubjects.length} ${
        matchingSubjects.length === 1 ? "materia" : "materias"
    }`;
    emptyResults.hidden = matchingSubjects.length > 0;
}

function createUnitNote(subject, unitNumber) {
    const editor = document.createElement("div");
    editor.className = "note-editor";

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

    editor.append(label, textarea, status);
    return editor;
}

function openSubject(subject) {
    detailTitle.textContent = subject;
    unitList.replaceChildren();

    for (let unitNumber = 1; unitNumber <= 3; unitNumber += 1) {
        const unit = document.createElement("article");
        unit.className = "unit-card";

        const heading = document.createElement("h3");
        heading.textContent = `Unidad ${unitNumber}`;

        const description = document.createElement("p");
        description.textContent = "Aquí podrás añadir temas, recursos y actividades.";

        unit.append(heading, description, createUnitNote(subject, unitNumber));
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

function showSubjects() {
    subjectDetail.hidden = true;
    subjectsSection.hidden = false;
    searchInput.focus();
    window.scrollTo({
        top: subjectsSection.offsetTop,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
}

searchInput.addEventListener("input", () => renderSubjects(searchInput.value));
backButton.addEventListener("click", showSubjects);

themeSelect.addEventListener("change", () => {
    document.documentElement.dataset.theme = themeSelect.value;
});

trackSelect.addEventListener("change", () => {
    if (!trackSelect.value) {
        musicPlayer.pause();
        musicPlayer.removeAttribute("src");
        musicStatus.textContent = "La música es opcional; elige una pista para comenzar.";
        return;
    }

    musicPlayer.src = trackSelect.value;
    musicPlayer.load();
    musicStatus.textContent = "Pista lista. Presiona reproducir cuando quieras.";
});

musicPlayer.addEventListener("error", () => {
    musicStatus.textContent = "No se pudo cargar esta pista. Comprueba que el archivo esté disponible.";
});

renderSubjects();
