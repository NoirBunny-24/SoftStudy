/* Física: unidades y temas de estudio.
 * Cada tema admite explicación, ejemplos, práctica y actividades de repaso. */
window.SoftStudyContent = window.SoftStudyContent || {};
window.SoftStudyContent["Física"] = [
    {
        title: "Unidad 1: Física y medición",
        description: "Aprende a describir situaciones, medir cantidades y representar fuerzas con unidades y vectores.",
        topics: [
            {
                title: "1. Cómo resolver un problema de física",
                explanation: "La física describe cómo se comportan y se mueven los objetos. Para resolver un ejercicio, lee y dibuja la situación, anota los datos con sus unidades, identifica qué debes encontrar, elige una relación, sustituye los valores y comprueba que la respuesta tenga sentido.",
                examples: [
                    { language: "Distancia con rapidez constante", code: "distancia = rapidez × tiempo\ndistancia = 2 m/s × 3 s\nDistancia = 6 m\n\nLas unidades también se simplifican:\n(m/s) × s = m" },
                ],
                practice: "Una persona camina a 1.5 m/s durante 4 s. ¿Qué distancia recorre? Escribe la unidad.",
            },
            {
                title: "2. Magnitudes, unidades y escalares",
                explanation: "Una magnitud física es una propiedad que se puede medir. Una medida completa incluye un número y una unidad. La longitud se expresa en metros (m), la masa en kilogramos (kg), el tiempo en segundos (s) y la fuerza en newtons (N). Una cantidad escalar, como la masa, solo necesita un valor; una vectorial, como una fuerza, también necesita dirección y sentido.",
                examples: [
                    { language: "Reconocer medidas", code: "4 kg → masa\n3 s → tiempo\n10 N hacia arriba → fuerza vectorial\n\nNo sumes unidades distintas:\n2 m + 30 cm = 2 m + 0.30 m = 2.30 m" },
                ],
                practice: "Indica cuáles son escalares y cuáles vectoriales: masa, tiempo, desplazamiento y fuerza.",
            },
        ],
    },
    {
        title: "Unidad 2: Vectores, fuerzas y equilibrio",
        description: "Representa fuerzas, dibuja diagramas de cuerpo libre y estudia cuándo se equilibran.",
        topics: [
            {
                title: "3. Vectores y componentes",
                explanation: "Un vector tiene magnitud, dirección y sentido; se representa con una flecha. Para sumar fuerzas en una línea, elige un sentido positivo y asigna signo negativo a las que apuntan en sentido contrario. Un vector inclinado puede separarse en componentes horizontal y vertical. Si el ángulo se da en grados, configura la calculadora en grados.",
                examples: [
                    { language: "Fuerzas opuestas", code: "10 N a la derecha y 6 N a la izquierda\nDerecha = positiva\nFuerza resultante = 10 - 6\nResultado: 4 N a la derecha" },
                    { language: "Componentes de una fuerza", code: "F = 10 N, θ = 30°\nFx = F cos(θ) = 10 cos(30°) ≈ 8.66 N\nFy = F sin(θ) = 10 sin(30°) = 5 N" },
                ],
                practice: "Sobre una caja actúan 12 N a la derecha y 7 N a la izquierda. Calcula la fuerza resultante e indica hacia dónde apunta.",
            },
            {
                title: "4. Primera ley de Newton e inercia",
                explanation: "La primera ley dice que cuando la fuerza total sobre un objeto es cero, este conserva su estado: permanece en reposo o sigue moviéndose en línea recta con velocidad constante. La inercia es la tendencia a resistir un cambio en el movimiento. Un objeto quieto puede tener fuerzas actuando sobre él si estas se equilibran.",
                examples: [
                    { language: "Un libro sobre una mesa", code: "Peso: 5 N hacia abajo\nFuerza normal de la mesa: 5 N hacia arriba\nFuerza total: 5 N - 5 N = 0 N\nEl libro permanece en reposo." },
                ],
                practice: "Un carrito avanza en línea recta a velocidad constante. Según la primera ley, ¿la fuerza total es cero o distinta de cero?",
            },
            {
                title: "5. Diagrama de cuerpo libre",
                explanation: "Un diagrama de cuerpo libre (DCL) muestra un objeto aislado y las fuerzas externas que actúan sobre él. Dibuja el objeto, identifica las interacciones y representa cada fuerza con una flecha etiquetada. El peso W = mg apunta hacia abajo; la fuerza normal N es perpendicular a la superficie; la tensión T tira a lo largo de una cuerda; la fricción se opone al deslizamiento o a su tendencia.",
                examples: [
                    { language: "Caja en reposo sobre el piso", code: "       ↑ N (fuerza del piso)\n     [ caja ]\n       ↓ W = mg (peso)\n\nSi no hay otras fuerzas verticales:\nN = W" },
                ],
                practice: "Dibuja el DCL de una lámpara quieta colgada de un cable. Etiqueta las dos fuerzas principales y sus direcciones.",
            },
            {
                title: "6. Equilibrio traslacional",
                explanation: "Un objeto está en equilibrio traslacional si no acelera. En dos dimensiones, la suma de las fuerzas horizontales y la suma de las verticales deben ser cero. Antes de calcular, elige ejes y mantén la misma convención de signos.",
                examples: [
                    { language: "Dos cuerdas sostienen una señal", code: "Peso = 30 N hacia abajo\nDos tensiones iguales T apuntan hacia arriba\nΣFy = 0: T + T - 30 = 0\n2T = 30\nT = 15 N en cada cuerda" },
                ],
                practice: "Dos cuerdas verticales iguales sostienen una carga de 40 N en reposo. ¿Qué tensión soporta cada cuerda?",
            },
        ],
    },
    {
        title: "Unidad 3: Giro y centro de masa",
        description: "Estudia cómo las fuerzas producen giros y cómo se describe el centro de una figura.",
        topics: [
            {
                title: "7. Momento de torsión",
                explanation: "El momento de torsión (torque) mide cuánto puede hacer girar una fuerza un objeto alrededor de un eje. Si la fuerza es perpendicular al brazo, τ = F × d, donde d es la distancia perpendicular al eje. Si la fuerza está inclinada, τ = rF sin(θ). Se mide en N·m. Para que un objeto rígido no tenga giro neto, la suma de momentos debe ser cero.",
                examples: [
                    { language: "Abrir una puerta", code: "Fuerza perpendicular: F = 10 N\nDistancia al eje: d = 0.20 m\nτ = F × d\nτ = 10 × 0.20 = 2 N·m" },
                ],
                practice: "Aplicas una fuerza perpendicular de 8 N a 0.5 m del eje. Calcula el momento de torsión.",
            },
            {
                title: "8. Centroide y centro de masa",
                explanation: "El centro de masa representa cómo está distribuida la masa de un objeto. El centroide es el centro geométrico de una forma; en una lámina uniforme coinciden. Para varias áreas, el centroide conjunto es un promedio ponderado por el tamaño de cada área. Mantén un origen y unidades consistentes; un hueco puede tratarse como área negativa.",
                examples: [
                    { language: "Centroide horizontal de dos áreas", code: "A1 = 2 cm², x1 = 1 cm\nA2 = 2 cm², x2 = 3 cm\nx̄ = (A1x1 + A2x2) / (A1 + A2)\nx̄ = (2×1 + 2×3) / 4 = 2 cm" },
                ],
                practice: "Dos áreas iguales tienen centros en x = 1 cm y x = 5 cm. ¿Dónde queda su centroide horizontal conjunto?",
            },
        ],
    },
    {
        title: "Unidad 4: Cinemática en línea recta",
        description: "Describe posición, velocidad y aceleración en movimientos rectos y verticales.",
        topics: [
            {
                title: "9. Posición, distancia, rapidez y aceleración",
                explanation: "La posición indica dónde está un objeto respecto a un punto de referencia. La distancia es la longitud total del recorrido; el desplazamiento es el cambio de posición y tiene dirección. La rapidez es distancia dividida entre tiempo; la velocidad relaciona desplazamiento y tiempo e incluye dirección. La aceleración mide cuánto cambia la velocidad por unidad de tiempo.",
                examples: [
                    { language: "Movimiento rectilíneo uniforme (MRU)", code: "v = Δx / Δt\ndesplazamiento = v × tiempo\n\nDesde x = 2 m hasta x = 14 m en 4 s:\nΔx = 14 - 2 = 12 m\nv = 12 m / 4 s = 3 m/s" },
                    { language: "Aceleración constante", code: "v = v₀ + at\nΔx = v₀t + (1/2)at²\n\nUsa estas relaciones cuando la aceleración no cambie." },
                ],
                practice: "Un patinador recorre 18 m en 6 s en línea recta y a velocidad constante. Calcula su velocidad.",
            },
            {
                title: "10. Caída libre y tiro vertical",
                explanation: "En el modelo ideal de caída libre se ignora la resistencia del aire. Cerca de la superficie terrestre, g ≈ 9.8 m/s² y apunta hacia abajo. Si eliges hacia arriba como positivo, a = -g. En el punto más alto de un lanzamiento vertical, la velocidad es momentáneamente cero, pero la gravedad sigue actuando.",
                examples: [
                    { language: "Una pelota se suelta desde el reposo", code: "v₀ = 0 m/s, a = -9.8 m/s², t = 2 s\nv = v₀ + at\nv = 0 + (-9.8)(2) = -19.6 m/s\nEl signo negativo indica que va hacia abajo." },
                ],
                practice: "Lanzas una pelota hacia arriba a 14 m/s. Aproximadamente, ¿cuánto tarda en llegar al punto más alto? Usa g = 9.8 m/s².",
            },
        ],
    },
    {
        title: "Unidad 5: Trayectorias y repaso",
        description: "Combina movimientos horizontal y vertical, explora el movimiento circular y comprueba lo aprendido.",
        topics: [
            {
                title: "11. Tiro parabólico",
                explanation: "Un objeto lanzado en diagonal sigue una trayectoria curva. Si se ignora el aire, su movimiento horizontal tiene velocidad constante y el vertical cambia por la gravedad. Ambas componentes comparten el mismo tiempo. Dibuja los ejes y separa la velocidad inicial usando coseno para la componente horizontal y seno para la vertical.",
                examples: [
                    { language: "Lanzamiento a 20 m/s y 30°", code: "v₀x = 20 cos(30°) ≈ 17.3 m/s\nv₀y = 20 sin(30°) = 10 m/s\n\nHorizontal: velocidad constante\nVertical: vᵧ = v₀y - gt" },
                ],
                practice: "Una pelota se lanza horizontalmente desde una mesa. ¿Qué componente de su velocidad cambia por la gravedad?",
            },
            {
                title: "12. Movimiento circular",
                explanation: "En el movimiento circular, un objeto recorre una circunferencia. El período T es el tiempo de una vuelta y la frecuencia f es el número de vueltas por segundo, así que f = 1/T. La rapidez tangencial es v = 2πr/T. En un giro uniforme, la velocidad apunta tangente al círculo y la aceleración centrípeta apunta hacia el centro: ac = v²/r.",
                examples: [
                    { language: "Una rueda completa una vuelta en un segundo", code: "r = 0.5 m, T = 1 s\nv = 2πr / T ≈ 3.14 m/s\nac = v² / r ≈ 19.7 m/s²\nf = 1 / T = 1 vuelta/s" },
                ],
                practice: "Un carrusel tarda 4 s en completar una vuelta. Calcula su frecuencia en vueltas por segundo.",
            },
            {
                title: "13. Ejercicios de repaso",
                explanation: "Resuelve los ejercicios con un dibujo cuando sea útil. Anota los datos y las unidades, y revisa signos y direcciones antes de consultar tus apuntes.",
                activities: [
                    "Unidades: elige una unidad para medir tiempo entre kg, s y N.",
                    "Vectores: calcula la resultante de 15 N a la derecha y 9 N a la izquierda.",
                    "Primera ley: un carrito va en línea recta a velocidad constante. ¿Cuál es la fuerza total?",
                    "Equilibrio: dos cuerdas iguales sostienen una carga de 40 N. Calcula la tensión de cada una.",
                    "Torsión: una fuerza perpendicular de 6 N actúa a 0.4 m del eje. Calcula τ.",
                    "Velocidad: recorres 24 m en 8 s a velocidad constante. Calcula la rapidez.",
                    "Caída libre: con g = 10 m/s², encuentra la velocidad después de 3 s de un objeto soltado desde el reposo; usa arriba como positivo.",
                    "Movimiento circular: un objeto da una vuelta cada 2 s. Calcula su frecuencia.",
                ],
            },
        ],
    },
];
