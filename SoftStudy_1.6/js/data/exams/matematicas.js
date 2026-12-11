/* Examen de Matemáticas. Las respuestas se revisan al enviar las 10 preguntas. */
window.SoftStudyExamQuestions = window.SoftStudyExamQuestions || {};
window.SoftStudyExamQuestions["Matemáticas"] = [
    {
        prompt: "¿Cuál de estos números es irracional?",
        options: ["3/4", "0.25", "√2", "-5"],
        answer: 2,
        explanation: "√2 no puede expresarse como una fracción exacta y su decimal no termina ni repite un patrón.",
    },
    {
        prompt: "¿Cuánto vale 18 - 2 × (3 + 4)?",
        options: ["4", "28", "112", "16"],
        answer: 0,
        explanation: "Primero se resuelve el paréntesis: 3 + 4 = 7; luego 2 × 7 = 14; finalmente 18 - 14 = 4.",
    },
    {
        prompt: "¿Cuánto es el 15% de 240?",
        options: ["15", "24", "36", "40"],
        answer: 2,
        explanation: "15% = 0.15, y 0.15 × 240 = 36.",
    },
    {
        prompt: "¿Cuál es el resultado de 2³ × 2²?",
        options: ["2⁵ = 32", "2⁶ = 64", "4⁵ = 1024", "2 = 2"],
        answer: 0,
        explanation: "Al multiplicar potencias de la misma base, se suman los exponentes: 2³ × 2² = 2⁵.",
    },
    {
        prompt: "Simplifica 3x + 2 + 5x - 7.",
        options: ["8x - 5", "8x + 9", "2x - 5", "15x - 5"],
        answer: 0,
        explanation: "Se agrupan términos semejantes: 3x + 5x = 8x y 2 - 7 = -5.",
    },
    {
        prompt: "¿Qué valor satisface 2x - 7 = 11?",
        options: ["2", "7", "9", "18"],
        answer: 2,
        explanation: "Al sumar 7 a ambos lados queda 2x = 18; al dividir entre 2, x = 9.",
    },
    {
        prompt: "¿Cuál es la solución del sistema x + y = 7, x - y = 1?",
        options: ["x = 4, y = 3", "x = 3, y = 4", "x = 7, y = 1", "x = 1, y = 7"],
        answer: 0,
        explanation: "Al sumar las ecuaciones se obtiene 2x = 8, entonces x = 4; al sustituir, y = 3.",
    },
    {
        prompt: "Si f(x) = 2x + 1, ¿cuánto vale f(3)?",
        options: ["5", "6", "7", "9"],
        answer: 2,
        explanation: "Sustituye x por 3: f(3) = 2(3) + 1 = 7.",
    },
    {
        prompt: "¿Cuál es el área de un triángulo con base de 10 cm y altura de 6 cm?",
        options: ["16 cm²", "30 cm²", "60 cm²", "80 cm²"],
        answer: 1,
        explanation: "El área es (base × altura) ÷ 2: (10 × 6) ÷ 2 = 30 cm².",
    },
    {
        prompt: "¿Cuántas soluciones reales tiene x² - 5x + 6 = 0?",
        options: ["Ninguna", "Una", "Dos: x = 2 y x = 3", "Infinitas"],
        answer: 2,
        explanation: "Se factoriza como (x - 2)(x - 3) = 0, por lo que las soluciones son 2 y 3.",
    },
];
