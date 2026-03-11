const preguntas = [
  // --- CONCEPTOS FUNDAMENTALES ---
  {
    pregunta: "¿Qué nombre recibe el ente geométrico que no tiene dimensiones y solo representa una posición?",
    opciones: ["Línea", "Plano", "Punto", "Segmento"],
    respuestaCorrecta: 2,
    retroalimentacion: "El punto es la unidad mínima en geometría; carece de longitud, anchura o altura."
  },
  {
    pregunta: "¿Cómo se define a una sucesión infinita de puntos que se extiende en una sola dimensión?",
    opciones: ["Recta", "Rayo", "Plano", "Vértice"],
    respuestaCorrecta: 0,
    retroalimentacion: "La recta es unidimensional y se extiende infinitamente en ambos sentidos."
  },
  {
    pregunta: "¿Qué nombre recibe la porción de recta limitada por dos puntos llamados extremos?",
    opciones: ["Semirrecta", "Segmento", "Vértice", "Arco"],
    respuestaCorrecta: 1,
    retroalimentacion: "A diferencia de la recta, el segmento tiene una longitud finita y medible."
  },
  {
    pregunta: "¿Cómo se llaman los puntos que pertenecen a una misma línea recta?",
    opciones: ["Coplanares", "Paralelos", "Colineales", "Adyacentes"],
    respuestaCorrecta: 2,
    retroalimentacion: "Puntos colineales son aquellos que pueden ser unidos por una misma línea recta."
  },
  {
    pregunta: "¿Cuántos puntos no colineales se requieren como mínimo para determinar un plano?",
    opciones: ["Dos", "Tres", "Cuatro", "Uno"],
    respuestaCorrecta: 1,
    retroalimentacion: "Por tres puntos no alineados pasa un único plano, definiendo una superficie bidimensional."
  },

  // --- ÁNGULOS ---
  {
    pregunta: "¿Cómo se clasifica un ángulo cuya medida es exactamente 90\u00B0?",
    opciones: ["Agudo", "Obtuso", "Recto", "Llano"],
    respuestaCorrecta: 2,
    retroalimentacion: "Un ángulo recto es aquel formado por dos semirrectas perpendiculares entre sí."
  },
  {
    pregunta: "¿Cuál es la suma de dos ángulos complementarios?",
    opciones: ["180\u00B0", "360\u00B0", "90\u00B0", "45\u00B0"],
    respuestaCorrecta: 2,
    retroalimentacion: "Dos ángulos son complementarios si al sumarse dan como resultado un ángulo recto (90\u00B0)."
  },
  {
    pregunta: "¿Cómo se llaman los ángulos que suman 180\u00B0?",
    opciones: ["Complementarios", "Suplementarios", "Opuestos", "Consecutivos"],
    respuestaCorrecta: 1,
    retroalimentacion: "Los ángulos suplementarios forman un ángulo llano al ser colocados de forma adyacente."
  },
  {
    pregunta: "¿Qué nombre reciben los ángulos que comparten el vértice y cuyos lados son semirrectas opuestas?",
    opciones: ["Adyacentes", "Alternos", "Opuestos por el vértice", "Colaterales"],
    respuestaCorrecta: 2,
    retroalimentacion: "Los ángulos opuestos por el vértice siempre tienen la misma medida (son congruentes)."
  },
  {
    pregunta: "¿Cómo se llama el ángulo que mide más de 90\u00B0 pero menos de 180\u00B0?",
    opciones: ["Agudo", "C\u00F3ncavo", "Obtuso", "Perigonal"],
    respuestaCorrecta: 2,
    retroalimentacion: "El ángulo obtuso es mayor que el recto pero menor que el llano."
  },

  // --- RECTAS PARALELAS Y SECANTES ---
  {
    pregunta: "Si dos rectas paralelas son cortadas por una transversal, \u00BFcómo son los ángulos alternos internos?",
    opciones: ["Suplementarios", "Diferentes", "Congruentes (Iguales)", "Complementarios"],
    respuestaCorrecta: 2,
    retroalimentacion: "Los ángulos alternos internos entre paralelas tienen la misma medida."
  },
  {
    pregunta: "\u00BFQué nombre reciben las rectas que mantienen una distancia constante y nunca se cruzan?",
    opciones: ["Secantes", "Perpendiculares", "Paralelas", "Oblicuas"],
    respuestaCorrecta: 2,
    retroalimentacion: "Las rectas paralelas tienen la misma pendiente y no tienen puntos en común."
  },
  {
    pregunta: "\u00BFCuánto suman los ángulos internos de un mismo lado (colaterales) entre dos rectas paralelas?",
    opciones: ["90\u00B0", "180\u00B0", "270\u00B0", "360\u00B0"],
    respuestaCorrecta: 1,
    retroalimentacion: "Los ángulos colaterales internos entre paralelas siempre son suplementarios (suman 180\u00B0)."
  },

  // --- TRIÁNGULOS ---
  {
    pregunta: "\u00BFCuál es la suma de los ángulos internos de cualquier triángulo plano?",
    opciones: ["360\u00B0", "180\u00B0", "90\u00B0", "540\u00B0"],
    respuestaCorrecta: 1,
    retroalimentacion: "En geometría euclidiana, la suma de los ángulos internos de un triángulo siempre es 180\u00B0."
  },
  {
    pregunta: "\u00BFCómo se clasifica un triángulo que tiene sus tres lados de diferente medida?",
    opciones: ["Equil\u00E1tero", "Is\u00F3sceles", "Escaleno", "Rect\u00E1ngulo"],
    respuestaCorrecta: 2,
    retroalimentacion: "Un triángulo escaleno no posee lados ni ángulos iguales."
  },
  {
    pregunta: "\u00BFQué propiedad define a un triángulo is\u00F3sceles?",
    opciones: ["Tres lados iguales", "Un \u00E1ngulo recto", "Dos lados iguales", "Ning\u00FAn lado igual"],
    respuestaCorrecta: 2,
    retroalimentacion: "El isósceles tiene dos lados iguales y, por consecuencia, los ángulos opuestos a esos lados también son iguales."
  },
  {
    pregunta: "En un triángulo rect\u00E1ngulo, \u00BFcómo se le llama al lado opuesto al ángulo de 90\u00B0?",
    opciones: ["Cateto adyacente", "Cateto opuesto", "Hipotenusa", "Bisectriz"],
    respuestaCorrecta: 2,
    retroalimentacion: "La hipotenusa es siempre el lado más largo de un triángulo rectángulo."
  },
  {
    pregunta: "\u00BFQué dice el Teorema de Pit\u00E1goras?",
    opciones: ["a+b=c", "a\u00B2+b\u00B2=c\u00B2", "a*b=c", "(a+b)\u00B2=c\u00B2"],
    respuestaCorrecta: 1,
    retroalimentacion: "El cuadrado de la hipotenusa (c) es igual a la suma de los cuadrados de los catetos (a y b)."
  },
  {
    pregunta: "\u00BFCuál es el área de un triángulo con base 10 cm y altura 8 cm?",
    opciones: ["80 cm\u00B2", "40 cm\u00B2", "20 cm\u00B2", "18 cm\u00B2"],
    respuestaCorrecta: 1,
    retroalimentacion: "El área se calcula como (Base x Altura) / 2. En este caso: (10 x 8) / 2 = 40."
  },
  {
    pregunta: "\u00BFCómo se llama el punto donde se cortan las tres alturas de un triángulo?",
    opciones: ["Baricentro", "Incentro", "Circuncentro", "Ortocentro"],
    respuestaCorrecta: 3,
    retroalimentacion: "El ortocentro es el punto de intersección de las alturas (segmentos perpendiculares desde el vértice al lado opuesto)."
  },
  {
    pregunta: "\u00BFQué es el baricentro de un triángulo?",
    opciones: ["Punto de unión de alturas", "Punto de unión de medianas", "Punto de unión de bisectrices", "Centro del c\u00EDrculo inscrito"],
    respuestaCorrecta: 1,
    retroalimentacion: "El baricentro es el centro de gravedad del triángulo donde se cruzan las medianas."
  },
  {
    pregunta: "\u00BFQué recta notable divide a un ángulo del triángulo en dos partes iguales?",
    opciones: ["Mediatriz", "Mediana", "Bisectriz", "Altura"],
    respuestaCorrecta: 2,
    retroalimentacion: "La bisectriz es el rayo que parte del vértice y divide el ángulo exactamente a la mitad."
  },
  {
    pregunta: "\u00BFCuál es el nombre del punto donde se cruzan las mediatrices de un triángulo?",
    opciones: ["Incentro", "Baricentro", "Circuncentro", "Ortocentro"],
    respuestaCorrecta: 2,
    retroalimentacion: "El circuncentro es el centro de la circunferencia que pasa por los tres vértices del triángulo."
  },
  {
    pregunta: "\u00BFQué propiedad tiene el Incentro de un triángulo?",
    opciones: ["Es el centro del c\u00EDrculo circunscrito", "Es el centro de gravedad", "Es el centro del c\u00EDrculo inscrito", "Es equidistante a los v\u00E9rtices"],
    respuestaCorrecta: 2,
    retroalimentacion: "El incentro es el punto de intersección de las bisectrices y es el centro de la circunferencia tangente a los lados."
  },
  {
    pregunta: "\u00BFCómo se llama el segmento que une un vértice con el punto medio del lado opuesto?",
    opciones: ["Altura", "Mediana", "Mediatriz", "Cuerda"],
    respuestaCorrecta: 1,
    retroalimentacion: "La mediana une el vértice con el punto medio; las tres medianas se cruzan en el baricentro."
  },

  // --- POLÍGONOS ---
  {
    pregunta: "\u00BFCómo se llama un polígono de siete lados?",
    opciones: ["Hex\u00E1gono", "Oct\u00E1gono", "Hept\u00E1gono", "Non\u00E1gono"],
    respuestaCorrecta: 2,
    retroalimentacion: "Un heptágono tiene 7 lados y 7 vértices."
  },
  {
    pregunta: "\u00BFCuál es la suma de los ángulos internos de un cuadrilátero?",
    opciones: ["180\u00B0", "360\u00B0", "540\u00B0", "720\u00B0"],
    respuestaCorrecta: 1,
    retroalimentacion: "Cualquier cuadrilátero puede dividirse en dos triángulos, por lo que 180\u00B0 x 2 = 360\u00B0."
  },
  {
    pregunta: "\u00BFQué es un polígono regular?",
    opciones: ["El que tiene lados curvos", "El que tiene todos sus lados y \u00E1ngulos iguales", "El que tiene m\u00E1s de 10 lados", "El que es c\u00F3ncavo"],
    respuestaCorrecta: 1,
    retroalimentacion: "Equilátero (lados iguales) y equiángulo (ángulos iguales) definen a un polígono regular."
  },
  {
    pregunta: "\u00BFCuál es la fórmula para calcular la suma de los ángulos internos de un polígono de 'n' lados?",
    opciones: ["180(n-2)", "360(n)", "180(n+2)", "90(n-1)"],
    respuestaCorrecta: 0,
    retroalimentacion: "La fórmula 180\u00B0 * (n - 2) permite conocer la suma total de los grados internos."
  },
  {
    pregunta: "\u00BFCuántas diagonales se pueden trazar desde un solo vértice en un hexágono?",
    opciones: ["6", "4", "3", "2"],
    respuestaCorrecta: 2,
    retroalimentacion: "La fórmula es (n - 3). Para un hexágono: 6 - 3 = 3 diagonales."
  },
  {
    pregunta: "\u00BFCómo se llama el cuadrilátero que tiene solo un par de lados paralelos?",
    opciones: ["Paralelogramo", "Trapecio", "Rombo", "Deltoide"],
    respuestaCorrecta: 1,
    retroalimentacion: "El trapecio se define por tener un par de bases paralelas y otros dos lados no paralelos."
  },
  {
    pregunta: "\u00BFQué caracteriza a un rombo?",
    opciones: ["Cuatro lados iguales y \u00E1ngulos de 90\u00B0", "Cuatro lados iguales y \u00E1ngulos opuestos iguales", "Lados opuestos iguales de dos en dos", "Solo dos lados paralelos"],
    respuestaCorrecta: 1,
    retroalimentacion: "El rombo es un paralelogramo con sus cuatro lados iguales, pero sus ángulos no son necesariamente rectos."
  },
  {
    pregunta: "\u00BFCuál es el área de un rombo cuyas diagonales miden 12 cm y 8 cm?",
    opciones: ["96 cm\u00B2", "48 cm\u00B2", "20 cm\u00B2", "40 cm\u00B2"],
    respuestaCorrecta: 1,
    retroalimentacion: "El área del rombo es (Diagonal mayor x Diagonal menor) / 2. (12 x 8) / 2 = 48."
  },

  // --- CÍRCULO Y CIRCUNFERENCIA ---
  {
    pregunta: "\u00BFCuál es la diferencia entre círculo y circunferencia?",
    opciones: ["Son lo mismo", "La circunferencia es el contorno y el c\u00EDrculo la superficie", "El c\u00EDrculo es el contorno y la circunferencia el relleno", "La circunferencia es 3D"],
    respuestaCorrecta: 1,
    retroalimentacion: "Circunferencia es la línea curva cerrada; círculo es el área interna limitada por ella."
  },
  {
    pregunta: "\u00BFCómo se llama el segmento que une el centro con cualquier punto de la circunferencia?",
    opciones: ["Di\u00E1metro", "Cuerda", "Radio", "Tangente"],
    respuestaCorrecta: 2,
    retroalimentacion: "El radio es constante en toda la circunferencia y equivale a la mitad del diámetro."
  },
  {
    pregunta: "\u00BFQué es el diámetro?",
    opciones: ["Una recta que no toca el c\u00EDrculo", "La cuerda m\u00E1s larga que pasa por el centro", "Un arco de 90 grados", "La mitad del radio"],
    respuestaCorrecta: 1,
    retroalimentacion: "El diámetro une dos puntos de la circunferencia pasando por el centro; mide 2 veces el radio."
  },
  {
    pregunta: "\u00BFCómo se llama la recta que toca a la circunferencia en un solo punto?",
    opciones: ["Secante", "Tangente", "Cuerda", "Radio"],
    respuestaCorrecta: 1,
    retroalimentacion: "La recta tangente es perpendicular al radio en el punto de contacto."
  },
  {
    pregunta: "\u00BFQué es una recta secante al círculo?",
    opciones: ["La que no lo toca", "La que lo toca en un punto", "La que lo corta en dos puntos", "La que rodea al c\u00EDrculo"],
    respuestaCorrecta: 2,
    retroalimentacion: "Una secante atraviesa el círculo intersecando la circunferencia en dos puntos distintos."
  },
  {
    pregunta: "\u00BFCómo se llama la porción de la circunferencia comprendida entre dos puntos de ella?",
    opciones: ["Segmento", "Arco", "Sector", "Flecha"],
    respuestaCorrecta: 1,
    retroalimentacion: "El arco es la medida de la curvatura entre dos puntos de la circunferencia."
  },
  {
    pregunta: "\u00BFCuál es la fórmula del perímetro (longitud) de la circunferencia?",
    opciones: ["\u03C0 * r\u00B2", "2 * \u03C0 * r", "\u03C0 * r", "d\u00B2 / 2"],
    respuestaCorrecta: 1,
    retroalimentacion: "La longitud es 2\u03C0r (o \u03C0 veces el diámetro)."
  },
  {
    pregunta: "\u00BFCuál es la fórmula para calcular el área del círculo?",
    opciones: ["2 * \u03C0 * r", "\u03C0 * r\u00B2", "(\u03C0 * d) / 2", "\u03C0\u00B2 * r"],
    respuestaCorrecta: 1,
    retroalimentacion: "El área se obtiene multiplicando Pi (\u03C0 \u2248 3.1416) por el cuadrado del radio."
  },
  {
    pregunta: "\u00BFQué nombre recibe la porción de círculo limitada por dos radios y un arco?",
    opciones: ["Segmento circular", "Corona circular", "Sector circular", "Trapecio circular"],
    respuestaCorrecta: 2,
    retroalimentacion: "Un sector circular parece una rebanada de pizza, delimitada por el centro, dos radios y el borde."
  },
  {
    pregunta: "\u00BFCómo se llama el ángulo cuyo vértice está en el centro de la circunferencia?",
    opciones: ["\u00C1ngulo inscrito", "\u00C1ngulo central", "\u00C1ngulo semi-inscrito", "\u00C1ngulo exterior"],
    respuestaCorrecta: 1,
    retroalimentacion: "La medida del ángulo central es igual a la medida del arco que subtiende."
  },
  {
    pregunta: "\u00BFCuál es la relación entre un ángulo inscrito y un ángulo central que comparten el mismo arco?",
    opciones: ["Son iguales", "El inscrito mide el doble", "El inscrito mide la mitad", "Suman 180\u00B0"],
    respuestaCorrecta: 2,
    retroalimentacion: "Un ángulo cuyo vértice está en la circunferencia (inscrito) mide la mitad que el ángulo central sobre el mismo arco."
  },
  {
    pregunta: "\u00BFQué valor tiene un ángulo inscrito que subtiende un diámetro (media circunferencia)?",
    opciones: ["45\u00B0", "90\u00B0", "180\u00B0", "60\u00B0"],
    respuestaCorrecta: 1,
    retroalimentacion: "Cualquier ángulo inscrito que abarque una semicircunferencia es siempre un ángulo recto (90\u00B0)."
  },
  {
    pregunta: "\u00BFCómo se llama el segmento que une dos puntos de la circunferencia sin pasar necesariamente por el centro?",
    opciones: ["Radio", "Tangente", "Cuerda", "Secante"],
    respuestaCorrecta: 2,
    retroalimentacion: "La cuerda une dos puntos; si pasa por el centro, se convierte en diámetro."
  },
  {
    pregunta: "\u00BFQué es una corona circular?",
    opciones: ["Un c\u00EDrculo muy grande", "La regi\u00F3n entre dos circunferencias conc\u00E9ntricas", "La mitad de un c\u00EDrculo", "Un c\u00EDrculo dentro de un cuadrado"],
    respuestaCorrecta: 1,
    retroalimentacion: "Se forma al restar el área de un círculo menor a un círculo mayor con el mismo centro."
  },
  {
    pregunta: "\u00BFCuánto mide el ángulo perigonal (una vuelta completa)?",
    opciones: ["90\u00B0", "180\u00B0", "270\u00B0", "360\u00B0"],
    respuestaCorrecta: 3,
    retroalimentacion: "Una revolución completa o círculo completo suma 360 grados sexagesimales."
  },

  // --- SEMEJANZA Y PERÍMETROS ---
  {
    pregunta: "\u00BFCuándo se dice que dos figuras son semejantes?",
    opciones: ["Cuando tienen el mismo color", "Cuando tienen la misma forma pero distinto tama\u00F1o", "Cuando tienen la misma \u00E1rea solamente", "Cuando son totalmente diferentes"],
    respuestaCorrecta: 1,
    retroalimentacion: "Figuras semejantes tienen ángulos iguales y lados proporcionales."
  },
  {
    pregunta: "\u00BFQué establece el Teorema de Tales?",
    opciones: ["La suma de \u00E1ngulos es 180", "Si se traza una paralela a un lado de un tri\u00E1ngulo, se obtiene otro semejante", "A mayor lado, mayor \u00E1ngulo", "El radio es la mitad del di\u00E1metro"],
    respuestaCorrecta: 1,
    retroalimentacion: "El Teorema de Tales fundamenta la semejanza de triángulos mediante rectas paralelas."
  },
  {
    pregunta: "\u00BFCuál es el perímetro de un hexágono regular de lado 5 cm?",
    opciones: ["25 cm", "30 cm", "35 cm", "20 cm"],
    respuestaCorrecta: 1,
    retroalimentacion: "Perímetro = n * lado. En el hexágono: 6 * 5 = 30 cm."
  },
  {
    pregunta: "\u00BFCómo se calcula el área de un polígono regular?",
    opciones: ["Base * Altura", "(Per\u00EDmetro * Apotema) / 2", "Lado * Lado", "(Diagonal mayor * menor) / 2"],
    respuestaCorrecta: 1,
    retroalimentacion: "El área de cualquier polígono regular usa el perímetro y la distancia del centro al lado (apotema)."
  },

  // --- RECTAS NOTABLES Y MÁS ---
  {
    pregunta: "\u00BFQué es la apotema?",
    opciones: ["El lado del pol\u00EDgono", "La distancia del centro al punto medio de un lado", "La diagonal principal", "El radio de la circunferencia circunscrita"],
    respuestaCorrecta: 1,
    retroalimentacion: "La apotema es perpendicular a uno de los lados y parte desde el centro del polígono regular."
  },
  {
    pregunta: "\u00BFCuál es el valor aproximado de la constante Pi (\u03C0)?",
    opciones: ["2.1416", "3.1416", "3.4116", "3.1614"],
    respuestaCorrecta: 1,
    retroalimentacion: "Pi representa la relación entre la longitud de una circunferencia y su diámetro."
  },
  {
    pregunta: "\u00BFQué es un ángulo cóncavo?",
    opciones: ["Mide menos de 90\u00B0", "Mide entre 180\u00B0 y 360\u00B0", "Mide exactamente 180\u00B0", "Mide 45\u00B0"],
    respuestaCorrecta: 1,
    retroalimentacion: "Un ángulo cóncavo o entrante supera el ángulo llano."
  },
  {
    pregunta: "En un sistema de coordenadas, \u00BFcómo se llama el eje horizontal?",
    opciones: ["Eje de las ordenadas", "Eje de las abscisas", "Origen", "Bisectriz"],
    respuestaCorrecta: 1,
    retroalimentacion: "El eje X es el de las abscisas y el eje Y es el de las ordenadas."
  },
  {
    pregunta: "\u00BFQué nombre recibe el punto (0,0) en el plano cartesiano?",
    opciones: ["V\u00E9rtice", "Foco", "Origen", "Centro"],
    respuestaCorrecta: 2,
    retroalimentacion: "El origen es el punto donde se intersectan los dos ejes coordenados."
  },
  {
    pregunta: "\u00BFCómo se llaman los polígonos que tienen todos sus ángulos internos menores a 180\u00B0?",
    opciones: ["C\u00F3ncavos", "Irregulares", "Convexos", "Complejos"],
    respuestaCorrecta: 2,
    retroalimentacion: "Un polígono es convexo si cualquier segmento que une dos puntos internos queda totalmente dentro de la figura."
  },
  {
    pregunta: "\u00BFCuál es el suplemento de un ángulo de 70\u00B0?",
    opciones: ["20\u00B0", "110\u00B0", "90\u00B0", "180\u00B0"],
    respuestaCorrecta: 1,
    retroalimentacion: "180 - 70 = 110. Los ángulos suplementarios deben sumar 180 grados."
  },
  {
    pregunta: "\u00BFCuál es el complemento de un ángulo de 35\u00B0?",
    opciones: ["55\u00B0", "145\u00B0", "65\u00B0", "90\u00B0"],
    respuestaCorrecta: 0,
    retroalimentacion: "90 - 35 = 55. Los ángulos complementarios deben sumar 90 grados."
  },
  {
    pregunta: "\u00BFQué nombre recibe el triángulo que tiene un ángulo mayor a 90\u00B0?",
    opciones: ["Acut\u00E1ngulo", "Rect\u00E1ngulo", "Obtus\u00E1ngulo", "Is\u00F3sceles"],
    respuestaCorrecta: 2,
    retroalimentacion: "Un triángulo obtusángulo tiene un ángulo obtuso."
  },
  {
    pregunta: "\u00BFCómo se llama el triángulo cuyos tres ángulos internos son agudos (menores a 90\u00B0)?",
    opciones: ["Rect\u00E1ngulo", "Acut\u00E1ngulo", "Escaleno", "Equil\u00E1tero"],
    respuestaCorrecta: 1,
    retroalimentacion: "El término proviene de 'agudo', indicando que todos sus ángulos son pequeños."
  },
  {
    pregunta: "\u00BFQué es el perímetro de una figura?",
    opciones: ["El espacio que ocupa", "La suma de las longitudes de sus lados", "La multiplicaci\u00F3n de sus lados", "La diagonal mayor"],
    respuestaCorrecta: 1,
    retroalimentacion: "El perímetro es la medida lineal del contorno de una figura cerrada."
  },
  {
    pregunta: "\u00BFCuál es el área de un cuadrado cuyo perímetro mide 20 cm?",
    opciones: ["400 cm\u00B2", "25 cm\u00B2", "20 cm\u00B2", "100 cm\u00B2"],
    respuestaCorrecta: 1,
    retroalimentacion: "Si el perímetro es 20, cada lado mide 5 (20/4). El área es Lado x Lado: 5 x 5 = 25."
  },
  {
    pregunta: "\u00BFCómo se llama la línea que corta a un segmento en su punto medio y forma un ángulo de 90\u00B0?",
    opciones: ["Bisectriz", "Mediana", "Mediatriz", "Altura"],
    respuestaCorrecta: 2,
    retroalimentacion: "La mediatriz es una recta perpendicular que biseca un segmento."
  },
  {
    pregunta: "\u00BFCuántos lados tiene un decágono?",
    opciones: ["10", "12", "20", "8"],
    respuestaCorrecta: 0,
    retroalimentacion: "Un decágono es un polígono con 10 lados y 10 ángulos."
  },
  {
    pregunta: "\u00BFQué es un sector circular?",
    opciones: ["La mitad de un c\u00EDrculo", "Parte del c\u00EDrculo entre dos radios y un arco", "Una cuerda que pasa por el centro", "El borde del c\u00EDrculo"],
    respuestaCorrecta: 1,
    retroalimentacion: "Es una 'rebanada' del círculo definida por un ángulo central."
  },
  {
    pregunta: "\u00BFCómo se le llama a los ángulos que están en la misma posición respecto a la transversal en dos paralelas?",
    opciones: ["Alternos", "Correspondientes", "Opuestos", "Suplementarios"],
    respuestaCorrecta: 1,
    retroalimentacion: "Los ángulos correspondientes son iguales entre rectas paralelas."
  },
  {
    pregunta: "\u00BFQué es el área?",
    opciones: ["El contorno de una figura", "La medida de la superficie de una figura", "El volumen de un cuerpo", "La suma de los v\u00E9rtices"],
    respuestaCorrecta: 1,
    retroalimentacion: "El área mide cuánto espacio bidimensional ocupa una figura."
  }
];