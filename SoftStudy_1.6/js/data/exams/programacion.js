/* Examen de Programación. Las respuestas se revisan al enviar las 10 preguntas. */
window.SoftStudyExamQuestions = window.SoftStudyExamQuestions || {};
window.SoftStudyExamQuestions["Programación"] = [
    {
        prompt: "¿Qué describe mejor un algoritmo?",
        options: [
            "Una secuencia ordenada de pasos para resolver una tarea",
            "Un tipo de variable que solo guarda números",
            "Una instrucción que siempre repite el programa",
            "El resultado que aparece al final de cualquier programa",
        ],
        answer: 0,
        explanation: "Un algoritmo organiza los pasos que llevan desde los datos de entrada hasta el resultado.",
    },
    {
        prompt: "En Python, ¿qué devuelve input() antes de convertir el dato?",
        options: [
            "Siempre un número entero",
            "Un texto (cadena)",
            "Un valor lógico",
            "Una lista",
        ],
        answer: 1,
        explanation: "input() entrega texto; usa int() o float() si necesitas trabajar con un número.",
    },
    {
        prompt: "¿Qué operador compara si dos valores son iguales en Python?",
        options: ["=", "==", "!=", "<-"],
        answer: 1,
        explanation: "En Python, = asigna un valor y == compara dos valores.",
    },
    {
        prompt: "¿Qué estructura permite ejecutar acciones según una condición?",
        options: ["if / else", "import", "return", "append"],
        answer: 0,
        explanation: "if evalúa una condición y puede ejecutar un bloque distinto con else.",
    },
    {
        prompt: "¿Qué números muestra range(1, 6) en un bucle for?",
        options: ["1, 2, 3, 4 y 5", "1, 2, 3, 4, 5 y 6", "0, 1, 2, 3, 4 y 5", "Solo el 1 y el 6"],
        answer: 0,
        explanation: "El límite final de range no se incluye, así que range(1, 6) termina en 5.",
    },
    {
        prompt: "¿Cuál es el índice del primer elemento de una lista de Python?",
        options: ["0", "1", "-1", "Depende del tipo de dato"],
        answer: 0,
        explanation: "Las posiciones de las listas de Python empiezan en 0.",
    },
    {
        prompt: "¿Qué información guarda un diccionario?",
        options: [
            "Pares de claves y valores",
            "Solo valores ordenados por posición",
            "Únicamente instrucciones repetidas",
            "Una colección que no puede cambiar",
        ],
        answer: 0,
        explanation: "Un diccionario relaciona claves con valores, por ejemplo un nombre con una calificación.",
    },
    {
        prompt: "¿Qué hace return dentro de una función?",
        options: [
            "Devuelve un resultado al lugar donde se llamó la función",
            "Repite la función para siempre",
            "Imprime siempre el resultado en pantalla",
            "Cambia el nombre de la función",
        ],
        answer: 0,
        explanation: "return entrega el resultado; print() es lo que muestra texto en pantalla.",
    },
    {
        prompt: "¿Qué valor calcula math.sqrt(16)?",
        options: ["4", "8", "16", "256"],
        answer: 0,
        explanation: "sqrt calcula la raíz cuadrada: 4 × 4 = 16.",
    },
    {
        prompt: "¿Qué práctica ayuda a que el código sea más claro y fácil de mantener?",
        options: [
            "Usar nombres descriptivos y probar casos distintos",
            "Escribir todo en una sola línea",
            "Repetir bloques en vez de crear funciones",
            "Borrar la indentación para ahorrar espacio",
        ],
        answer: 0,
        explanation: "Nombres claros, funciones y pruebas facilitan la lectura y ayudan a encontrar errores.",
    },
];
