/* Programación: unidades y temas de estudio.
 * Cada tema admite explicación, ejemplos, práctica y actividades de repaso. */
window.SoftStudyContent = window.SoftStudyContent || {};
window.SoftStudyContent["Programación"] = [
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
