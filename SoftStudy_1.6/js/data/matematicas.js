/* Matemáticas: unidades y temas de estudio.
 * Cada tema admite explicación, ejemplos, práctica y actividades de repaso. */
window.SoftStudyContent = window.SoftStudyContent || {};
window.SoftStudyContent["Matemáticas"] = [
    {
        title: "Unidad 1: Repaso de lo básico",
        description: "Repasa los números, las operaciones y las herramientas que usarás en los demás temas.",
        topics: [
            {
                title: "1. Tipos de números",
                explanation: "Los números naturales sirven para contar; los enteros también incluyen el cero y los negativos. Los racionales se pueden escribir como una fracción a/b, con b distinto de cero; sus decimales terminan o repiten un patrón. Los irracionales, como π y √2, no se pueden escribir como una fracción exacta. Los reales reúnen racionales e irracionales. Más adelante, los complejos permiten usar i, donde i² = -1.",
                examples: [
                    { language: "Ejemplos", code: "Naturales: 1, 2, 3… (algunos cursos incluyen el 0)\nEnteros: …, -2, -1, 0, 1, 2, …\nRacionales: 3/4 = 0.75; 1/3 = 0.333…\nIrracionales: π = 3.14159…; √2 = 1.4142…\nComplejos: 2 + 3i" },
                ],
                practice: "Clasifica -5, 0, 7/8 y √3. Recuerda que algunos números pertenecen a más de un conjunto.",
            },
            {
                title: "2. Signos y orden de las operaciones",
                explanation: "Al multiplicar o dividir, signos iguales dan un resultado positivo y signos distintos uno negativo. Para operaciones combinadas, resuelve primero agrupadores (paréntesis, corchetes o llaves), luego potencias y raíces, después multiplicaciones y divisiones de izquierda a derecha, y al final sumas y restas de izquierda a derecha.",
                examples: [
                    { language: "Paso a paso", code: "18 - 2 × (3 + 4)\n= 18 - 2 × 7\n= 18 - 14\n= 4" },
                    { language: "Reglas de signos", code: "(-5) + 8 = 3\n(-4) × 3 = -12\n(-4) × (-3) = 12" },
                ],
                practice: "Resuelve 24 ÷ 3 + 2 × (5 - 1) y (-6) + 2 × 5. Escribe qué operación haces primero.",
            },
            {
                title: "3. Fracciones, decimales y porcentajes",
                explanation: "Una fracción a/b representa partes de un todo: a es el numerador y b el denominador, que nunca puede ser cero. Para sumar o restar, usa un denominador común; para multiplicar, multiplica numeradores y denominadores; para dividir, multiplica por la fracción inversa. Simplifica el resultado cuando sea posible. Un porcentaje es una cantidad de cada 100.",
                examples: [
                    { language: "Operaciones con fracciones", code: "1/3 + 1/4 = 4/12 + 3/12 = 7/12\n2/3 × 3/5 = 6/15 = 2/5\n2/3 ÷ 4/5 = 2/3 × 5/4 = 5/6" },
                    { language: "Decimal y porcentaje", code: "25% = 25/100 = 0.25\n15% de 200 = 0.15 × 200 = 30\n20% de descuento en $600:\n600 - (0.20 × 600) = $480" },
                ],
                practice: "Calcula 2/5 + 1/2, simplifica 12/18 y encuentra el 15% de 240.",
            },
            {
                title: "4. Potencias y raíces",
                explanation: "Una potencia repite una multiplicación: 2³ = 2 × 2 × 2. Una raíz cuadrada pregunta qué número, multiplicado por sí mismo, da el valor dentro de la raíz. Al multiplicar potencias de la misma base, suma los exponentes; al dividirlas, réstalos (si la base no es cero).",
                examples: [
                    { language: "Ejemplos", code: "2³ = 2 × 2 × 2 = 8\n5² = 25\n10⁰ = 1\n√49 = 7, porque 7² = 49\n2³ × 2² = 2⁵ = 32" },
                ],
                practice: "Calcula 3² + √64, 2³ × 2² y (-3)². Observa cómo los paréntesis afectan el último resultado.",
            },
        ],
    },
    {
        title: "Unidad 2: Álgebra y ecuaciones",
        description: "Usa letras para representar cantidades, simplifica expresiones y encuentra valores desconocidos.",
        topics: [
            {
                title: "5. Expresiones algebraicas",
                explanation: "El álgebra usa letras para representar números conocidos o desconocidos. En 4x + 3, x es la variable, 4 el coeficiente y 3 el término constante. Los nombres indican cuántos términos tiene una expresión: monomio (uno), binomio (dos) o trinomio (tres); todos son polinomios. Solo puedes sumar o restar términos semejantes, es decir, los que tienen las mismas variables con los mismos exponentes.",
                examples: [
                    { language: "Reducir términos semejantes", code: "3x + 2 + 5x - 7\n= (3x + 5x) + (2 - 7)\n= 8x - 5" },
                    { language: "Propiedad distributiva", code: "3(x + 4) = 3x + 12\nSi x = 2: 3x + 1 = 3(2) + 1 = 7" },
                ],
                practice: "Simplifica 6a - 2 + 3a + 5, desarrolla 4(y - 2) y evalúa 2x + 3 cuando x = 5.",
            },
            {
                title: "6. Ecuaciones de primer grado",
                explanation: "Resolver una ecuación es encontrar el valor que hace verdadera una igualdad. Para mantenerla equilibrada, suma, resta, multiplica o divide ambos lados por la misma cantidad; no dividas entre cero. Al final, sustituye tu solución en la ecuación original para comprobarla.",
                examples: [
                    { language: "Resolver y comprobar", code: "3x + 5 = 20\n3x = 15  (resta 5 a ambos lados)\nx = 5    (divide ambos lados entre 3)\n\nComprobación: 3(5) + 5 = 20" },
                    { language: "Con una fracción", code: "x/4 + 2 = 5\nx/4 = 3\nx = 12" },
                ],
                practice: "Resuelve y comprueba 2x - 7 = 11, 5(x + 1) = 30 y x/3 - 2 = 4.",
            },
            {
                title: "7. Sistemas de ecuaciones",
                explanation: "Un sistema reúne ecuaciones que deben cumplirse al mismo tiempo. Con sustitución, despeja una variable y reemplázala en la otra ecuación. Con reducción, suma o resta las ecuaciones para eliminar una variable. La solución es un par de valores que satisface las dos.",
                examples: [
                    { language: "Sustitución", code: "y = x + 1,   x + y = 5\nx + (x + 1) = 5\n2x = 4, por lo tanto x = 2\ny = 2 + 1 = 3\nSolución: (x, y) = (2, 3)" },
                    { language: "Reducción", code: "x + y = 7\nx - y = 1\nAl sumar: 2x = 8, así que x = 4\ny = 3\nSolución: (4, 3)" },
                ],
                practice: "Resuelve x + y = 9 y x - y = 3. Comprueba el par obtenido en ambas ecuaciones.",
            },
        ],
    },
    {
        title: "Unidad 3: Funciones y geometría",
        description: "Representa relaciones con tablas y gráficas, y resuelve problemas con figuras y medidas.",
        topics: [
            {
                title: "8. Funciones y gráficas",
                explanation: "Una función asigna exactamente una salida a cada valor de entrada. En f(x) = 2x + 1, reemplaza x para calcular f(x). En una recta y = mx + b, m es la pendiente (cuánto cambia y al avanzar una unidad en x) y b indica dónde cruza el eje vertical.",
                examples: [
                    { language: "Tabla de valores", code: "f(x) = 2x + 1\nx = 0 → f(0) = 1\nx = 1 → f(1) = 3\nx = 2 → f(2) = 5\nPuntos: (0, 1), (1, 3), (2, 5)" },
                    { language: "Leer la recta", code: "y = 2x + 1\nPendiente: 2\nCruce con el eje vertical: (0, 1)" },
                ],
                practice: "Para y = -x + 4, calcula y cuando x = 0, 2 y 4. Indica dónde cruza cada eje.",
            },
            {
                title: "9. Geometría y teorema de Pitágoras",
                explanation: "El perímetro mide el contorno; el área mide la superficie; el volumen mide el espacio de un cuerpo. Usa unidades lineales para longitudes, cuadradas para áreas y cúbicas para volúmenes. En un triángulo rectángulo, los catetos a y b y la hipotenusa c cumplen a² + b² = c²; la hipotenusa está frente al ángulo recto.",
                examples: [
                    { language: "Fórmulas frecuentes", code: "Rectángulo: A = base × altura\n              P = 2 × (base + altura)\nTriángulo:   A = (base × altura) ÷ 2\nCírculo:     A = πr², C = 2πr\nPrisma:      V = largo × ancho × altura" },
                    { language: "Pitágoras", code: "a = 3, b = 4\nc² = 3² + 4² = 9 + 16 = 25\nc = √25 = 5" },
                ],
                practice: "Encuentra el área de un triángulo de base 10 cm y altura 6 cm. Luego calcula la hipotenusa con catetos de 5 cm y 12 cm.",
            },
        ],
    },
    {
        title: "Unidad 4: Ecuaciones cuadráticas",
        description: "Explora ecuaciones con una variable elevada al cuadrado y aprende dos formas de resolverlas.",
        topics: [
            {
                title: "10. Ecuaciones de segundo grado",
                explanation: "Una ecuación cuadrática tiene la forma ax² + bx + c = 0, donde a no es cero. Se puede resolver por factorización o con la fórmula general. El discriminante b² - 4ac indica el tipo de solución: si es positivo hay dos soluciones reales, si es cero hay una solución real repetida y si es negativo no hay soluciones reales.",
                examples: [
                    { language: "Factorización", code: "x² - 5x + 6 = 0\n(x - 2)(x - 3) = 0\nx = 2 o x = 3" },
                    { language: "Fórmula general", code: "x = (-b ± √(b² - 4ac)) / (2a)\nPara x² - 5x + 6 = 0:\na = 1, b = -5, c = 6\nDiscriminante = 25 - 24 = 1\nx = (5 ± 1) / 2 → x = 3 o x = 2" },
                ],
                practice: "Resuelve x² - 7x + 12 = 0 por factorización y sustituye las soluciones para comprobarlas.",
            },
        ],
    },
    {
        title: "Unidad 5: Estadística, probabilidad y repaso",
        description: "Resume conjuntos de datos, calcula posibilidades sencillas y practica lo aprendido.",
        topics: [
            {
                title: "11. Estadística y probabilidad",
                explanation: "La media es la suma de los datos dividida entre su cantidad; la mediana es el valor central después de ordenar los datos (si hay una cantidad par, promedia los dos del centro); la moda es el valor que más se repite. En un experimento con resultados igualmente posibles, la probabilidad de un evento es casos favorables divididos entre casos posibles.",
                examples: [
                    { language: "Media, mediana y moda", code: "Datos: 2, 3, 3, 8\nMedia = (2 + 3 + 3 + 8) ÷ 4 = 4\nMediana = (3 + 3) ÷ 2 = 3\nModa = 3" },
                    { language: "Probabilidad", code: "Un dado tiene 6 resultados posibles.\nHay 3 números pares: 2, 4 y 6.\nP(par) = 3/6 = 1/2 = 50%" },
                ],
                practice: "Calcula media, mediana y moda de 4, 6, 6, 8, 11. En una bolsa hay 3 bolas rojas y 2 azules: ¿cuál es la probabilidad de sacar una azul?",
            },
            {
                title: "12. Retos de repaso",
                explanation: "Resuelve estos ejercicios sin mirar los ejemplos. Anota los pasos y comprueba cada respuesta sustituyendo, simplificando o estimando cuando sea posible.",
                activities: [
                    "Operaciones: calcula 24 ÷ 3 + 2 × (5 - 1).",
                    "Fracciones: resuelve 3/4 - 1/6 y simplifica.",
                    "Porcentajes: una mochila cuesta $600 y tiene 20% de descuento. Encuentra el precio final.",
                    "Álgebra: simplifica 4x + 3 - 2x + 8 y evalúa cuando x = 5.",
                    "Ecuación: resuelve y comprueba 4x - 9 = 15.",
                    "Sistema: resuelve x + y = 10 y x - y = 2.",
                    "Geometría: calcula área y perímetro de un rectángulo de 9 cm por 4 cm.",
                    "Cuadrática: encuentra las soluciones de x² - 9x + 20 = 0.",
                    "Datos: encuentra la media y mediana de 5, 7, 7, 9.",
                ],
            },
        ],
    },
];
