const gradosEscuela = [
    { id: "preparatoria", nombre: "Preparatoria (1.º Grado)", subEn: "Greetings, colors, numbers, animals & family", subEs: "Saludos, colores, números, animales y familia", icono: "🧸", color: "#10b981" },
    { id: "grado2", nombre: "2.º Grado (Pre-A1)", subEn: "Classroom, body parts, food & basic actions", subEs: "Aula, partes del cuerpo, comida y acciones básicas", icono: "🚀", color: "#059669" },
    { id: "grado3", nombre: "3.º Grado (A1.1)", subEn: "Verb To Be, days, months & basic descriptions", subEs: "Verbo To Be, días, meses y descripciones básicas", icono: "🧩", color: "#14b8a6" },
    { id: "grado4", nombre: "4.º Grado (A1.1)", subEn: "Can/Can't, clothes, weather & prepositions", subEs: "Habilidades (Can), ropa, clima y preposiciones", icono: "📐", color: "#0d9488" },
    { id: "grado5", nombre: "5.º Grado (A1.2)", subEn: "Present Simple, daily routines & telling time", subEs: "Presente Simple, rutinas diarias y la hora", icono: "🧭", color: "#16a34a" },
    { id: "grado6", nombre: "6.º Grado (A1.2)", subEn: "Present Continuous, comparatives & places", subEs: "Presente Continuo, comparativos y lugares", icono: "📊", color: "#15803d" },
    { id: "grado7", nombre: "7.º Grado (A1+)", subEn: "Past Simple (was/were, regular verbs) & plans", subEs: "Pasado Simple (was/were, verbos regulares) y planes", icono: "🎯", color: "#047857" }
];

const gradosColegio = [
    { id: "grado8", nombre: "8.º Grado (A2.1)", subEn: "Past Simple irregular, frequency & countables", subEs: "Pasado irregular, frecuencia y contables/incontables", icono: "🔢", color: "#059669" },
    { id: "grado9", nombre: "9.º Grado (A2.1)", subEn: "Present Perfect, First Conditional & For/Since", subEs: "Presente Perfecto, Primer Condicional y For/Since", icono: "🧮", color: "#0d9488" },
    { id: "grado10", nombre: "10.º Grado (A2.2)", subEn: "Used to, Second Conditional & Passive Voice", subEs: "Hábitos pasados (Used to), Segundo Condicional y Voz Pasiva", icono: "📈", color: "#10b981" },
    { id: "bach1", nombre: "1.º Bachillerato (B1.1)", subEn: "Past Perfect, Reported Speech & Relative Clauses", subEs: "Pasado Perfecto, Estilo Indirecto y Cláusulas Relativas", icono: "⚡", color: "#047857" },
    { id: "bach2", nombre: "2.º Bachillerato (B1.1)", subEn: "Third Conditional, Wishes & Phrasal Verbs", subEs: "Tercer Condicional, Deseos y Verbos Frasales", icono: "🌐", color: "#15803d" },
    { id: "bach3", nombre: "3.º Bachillerato (B1.2)", subEn: "Future Perfect, Academic English & Job Interview", subEs: "Futuro Perfecto, Inglés Académico y Entrevista Laboral", icono: "🎓", color: "#065f46" }
];

const GRADOS_CON_TRADUCCION = ["preparatoria", "grado2", "grado3", "grado4", "grado5", "grado6", "grado7"];

// Diccionario inteligente para traducir al español cualquier pregunta completa de Preparatoria a 7.º Grado
const PLANTILLAS_PREGUNTAS_ES = [
    [/^How do you say ['"](.+?)['"] in English\?$/i, "¿Cómo se dice «$1» en inglés?"],
    [/^What color is (?:a |an |the )?(.+?)\?$/i, "¿De qué color es $1?"],
    [/^What number comes after (.+?)\?$/i, "¿Qué número viene después de $1?"],
    [/^What number comes before (.+?)\?$/i, "¿Qué número viene antes de $1?"],
    [/^How many (.+?) are there\?$/i, "¿Cuántos/as $1 hay?"],
    [/^Which one is (?:a |an )?(.+?)\?$/i, "¿Cuál es $1?"],
    [/^What animal says ['"](.+?)['"]\?$/i, "¿Qué animal hace «$1»?"],
    [/^What is the opposite of ['"]?(.+?)['"]?\?$/i, "¿Cuál es el opuesto de «$1»?"],
    [/^What day comes after (.+?)\?$/i, "¿Qué día viene después de $1?"],
    [/^What day comes before (.+?)\?$/i, "¿Qué día viene antes de $1?"],
    [/^What month comes after (.+?)\?$/i, "¿Qué mes viene después de $1?"],
    [/^What time is it\?\s*\((.+?)\)$/i, "¿Qué hora es? ($1)"],
    [/^Where is the (.+?)\?$/i, "¿Dónde está $1?"],
    [/^What is the weather like\?$/i, "¿Cómo está el clima?"],
    [/^Complete(?: the sentence)?:\s*(.+)$/i, "Completa la oración: $1"],
    [/^Choose the correct (?:word|option|verb|answer):\s*(.+)$/i, "Elige la opción correcta: $1"]
];

const VOCABULARIO_BASE_ES = {
    "one": "uno", "two": "dos", "three": "tres", "four": "cuatro", "five": "cinco",
    "six": "seis", "seven": "siete", "eight": "ocho", "nine": "nueve", "ten": "diez",
    "eleven": "once", "twelve": "doce", "thirteen": "trece", "fourteen": "catorce", "fifteen": "quince",
    "sixteen": "dieciséis", "seventeen": "diecisiete", "eighteen": "dieciocho", "nineteen": "diecinueve", "twenty": "veinte",
    "the sun": "el sol", "the sky": "el cielo", "grass": "el césped", "a banana": "un plátano",
    "an apple": "una manzana", "milk": "la leche", "snow": "la nieve", "coal": "el carbón",
    "a frog": "una rana", "an elephant": "un elefante", "a pig": "un cerdo", "a carrot": "una zanahoria",
    "monday": "lunes", "tuesday": "martes", "wednesday": "miércoles", "thursday": "jueves",
    "friday": "viernes", "saturday": "sábado", "sunday": "domingo",
    "january": "enero", "february": "febrero", "march": "marzo", "april": "abril",
    "may": "mayo", "june": "junio", "july": "julio", "august": "agosto",
    "september": "septiembre", "october": "octubre", "november": "noviembre", "december": "diciembre",
    "big": "grande", "small": "pequeño", "tall": "alto", "short": "bajo/corto",
    "hot": "caliente", "cold": "frío", "happy": "feliz", "sad": "triste",
    "fast": "rápido", "slow": "lento", "open": "abierto", "closed": "cerrado",
    "day": "día", "night": "noche", "up": "arriba", "down": "abajo",
    "cat": "gato", "dog": "perro", "ball": "pelota", "book": "libro", "apple": "manzana"
};

const FRASES_COMUNES_ES = [
    [/\bGood morning\b/gi, "Buenos días"],
    [/\bGood afternoon\b/gi, "Buenas tardes"],
    [/\bGood evening\b/gi, "Buenas noches"],
    [/\bGood night\b/gi, "Buenas noches (al despedirse)"],
    [/\bThank you\b/gi, "Gracias"],
    [/\bYou are welcome\b/gi, "De nada"],
    [/\bMy name is\b/gi, "Mi nombre es"],
    [/\bWhat is your name\?/gi, "¿Cómo te llamas?"],
    [/\bHow old are you\?/gi, "¿Cuántos años tienes?"],
    [/\bHow are you\?/gi, "¿Cómo estás?"],
    [/\bI am (\d+) years old\b/gi, "Tengo $1 años"],
    [/\bShe is\b/gi, "Ella es / está"],
    [/\bHe is\b/gi, "Él es / está"],
    [/\bThey are\b/gi, "Ellos/as son / están"],
    [/\bWe are\b/gi, "Nosotros/as somos / estamos"],
    [/\bYou are\b/gi, "Tú eres / estás"],
    [/\bI am\b/gi, "Yo soy / estoy"],
    [/\bIt is\b/gi, "Es / Está"],
    [/\bThere are\b/gi, "Hay (plural)"],
    [/\bThere is\b/gi, "Hay (singular)"],
    [/\bI have\b/gi, "Yo tengo"],
    [/\bShe has\b/gi, "Ella tiene"],
    [/\bHe has\b/gi, "Él tiene"],
    [/\bI like\b/gi, "Me gusta"],
    [/\bI don't like\b/gi, "No me gusta"],
    [/\bI can\b/gi, "Yo puedo"],
    [/\bI can't\b/gi, "Yo no puedo"],
    [/\bYesterday\b/gi, "Ayer"],
    [/\bEvery day\b/gi, "Todos los días"],
    [/\bRight now\b/gi, "Ahora mismo"],
    [/\bmy mother\b/gi, "mi madre"],
    [/\bmy father\b/gi, "mi padre"],
    [/\bmy sister\b/gi, "mi hermana"],
    [/\bmy brother\b/gi, "mi hermano"],
    [/\bthe cat\b/gi, "el gato"],
    [/\bthe dog\b/gi, "el perro"],
    [/\bon the table\b/gi, "sobre la mesa"],
    [/\bunder the chair\b/gi, "debajo de la silla"],
    [/\bin the box\b/gi, "dentro de la caja"],
    [/\bto school\b/gi, "a la escuela"],
    [/\bat school\b/gi, "en la escuela"]
];

function traducirTermino(texto) {
    const limpio = texto.trim().toLowerCase();
    return VOCABULARIO_BASE_ES[limpio] || texto;
}

function traducirPreguntaCompletaAlEspanol(ej) {
    // 1. Si el ejercicio ya tiene una traducción explícita completa, usarla
    if (ej.traduccion && ej.traduccion.trim() !== "") {
        return ej.traduccion.trim();
    }

    const q = (ej.pregunta || "").trim();
    if (!q) return "Escucha la pronunciación y elige la respuesta correcta.";

    // 2. Probar plantillas exactas de preguntas escolares
    for (const [regex, reemplazo] of PLANTILLAS_PREGUNTAS_ES) {
        const match = q.match(regex);
        if (match) {
            const argTraducido = match[1] ? traducirTermino(match[1]) : "";
            return reemplazo.replace("$1", argTraducido);
        }
    }

    // 3. Traducción por reemplazo de estructuras comunes en inglés
    let traducida = q;
    for (const [regex, reemplazo] of FRASES_COMUNES_ES) {
        traducida = traducida.replace(regex, reemplazo);
    }

    // Si logró traducir partes clave de la oración, mostrarla limpia
    if (traducida !== q) {
        return traducida;
    }

    // 4. Si es una oración corta para completar, indicar su sentido en español
    if (q.includes("___")) {
        return `Completa el espacio en blanco en la oración: «${q}»`;
    }

    return `Lee con atención la pregunta en inglés: «${q}»`;
}

// Unificar todos los bancos de ejercicios cargados en memoria
function construirBaseDatosUnificada() {
    const unificada = {};
    const fuentes = [];

    if (typeof BANCO_PREGUNTAS !== "undefined") fuentes.push(BANCO_PREGUNTAS);
    if (typeof BANCO_EJERCICIOS !== "undefined") fuentes.push(BANCO_EJERCICIOS);
    if (typeof BANCO_PREGUNTAS_EXTRA !== "undefined") fuentes.push(BANCO_PREGUNTAS_EXTRA);
    if (typeof baseDatosEjercicios !== "undefined") fuentes.push(baseDatosEjercicios);

    fuentes.forEach(fuente => {
        Object.keys(fuente).forEach(clave => {
            if (!Array.isArray(fuente[clave])) return;
            if (!unificada[clave]) unificada[clave] = [];

            fuente[clave].forEach(item => {
                const textoQ = item.q || item.pregunta || "";
                const yaExiste = unificada[clave].some(x => (x.q || x.pregunta) === textoQ);
                if (!yaExiste) {
                    unificada[clave].push(normalizarEjercicio(item));
                }
            });
        });
    });

    return unificada;
}

function normalizarEjercicio(item) {
    const pregunta = item.q || item.pregunta || "";
    const opcionesRaw = item.opts || item.opciones || [];
    const optImgs = item.optImgs || [];

    const opcionesEstructuradas = opcionesRaw.map((op, idx) => {
        const texto = typeof op === "object" ? op.en : String(op);
        const emoji = optImgs[idx] || "";
        return { texto, emoji };
    });

    let respuestaTexto = "";
    if (typeof item.ans === "number" && opcionesEstructuradas[item.ans]) {
        respuestaTexto = opcionesEstructuradas[item.ans].texto;
    } else if (typeof item.respuesta === "string") {
        respuestaTexto = item.respuesta;
    } else if (opcionesEstructuradas.length > 0) {
        respuestaTexto = opcionesEstructuradas[0].texto;
    }

    // Nota: NO usar imgLabel como traducción porque imgLabel contiene la respuesta en inglés
    return {
        tema: item.tema || "English Practice",
        pregunta,
        opciones: opcionesEstructuradas,
        respuesta: respuestaTexto,
        explicacion: item.exp || item.explicacion || "",
        traduccion: item.traduccion || item.es || "",
        img: item.img || "",
        imgLabel: item.imgLabel || "",
        modalidad: item.modalidad || "seleccion"
    };
}

let BASE_DATOS_COMPLETA = {};

const MAPA_COLORES_VISUAL = {
    "red": { bg: "#ef4444", text: "#ffffff", border: "#b91c1c" },
    "blue": { bg: "#3b82f6", text: "#ffffff", border: "#1d4ed8" },
    "yellow": { bg: "#facc15", text: "#1f2937", border: "#ca8a04" },
    "green": { bg: "#22c55e", text: "#ffffff", border: "#15803d" },
    "orange": { bg: "#f97316", text: "#ffffff", border: "#c2410c" },
    "pink": { bg: "#f472b6", text: "#ffffff", border: "#db2777" },
    "purple": { bg: "#a855f7", text: "#ffffff", border: "#7e22ce" },
    "white": { bg: "#ffffff", text: "#1f2937", border: "#9ca3af" },
    "black": { bg: "#1f2937", text: "#ffffff", border: "#000000" },
    "brown": { bg: "#92400e", text: "#ffffff", border: "#78350f" },
    "gray": { bg: "#9ca3af", text: "#111827", border: "#4b5563" }
};

function obtenerApoyoVisualOpcion(opcionObj, gradoActual, temaActual) {
    const gradosInfantiles = ["preparatoria", "grado2", "grado3"];
    const clave = opcionObj.texto.trim().toLowerCase();
    const esTemaFrutas = (temaActual || "").toLowerCase().includes("fruit");

    if (gradosInfantiles.includes(gradoActual) && !esTemaFrutas && MAPA_COLORES_VISUAL[clave]) {
        const c = MAPA_COLORES_VISUAL[clave];
        return {
            estilo: `style="background-color: ${c.bg}; color: ${c.text}; border-color: ${c.border};"`,
            claseExtra: "btn-color-card",
            htmlExtra: opcionObj.emoji ? `<span class="opt-emoji">${opcionObj.emoji}</span>` : ""
        };
    }

    if (opcionObj.emoji) {
        return {
            estilo: "",
            claseExtra: "",
            htmlExtra: `<span class="opt-emoji" aria-hidden="true">${opcionObj.emoji}</span>`
        };
    }

    return { estilo: "", claseExtra: "", htmlExtra: "" };
}

let estado = {
    estudianteNombre: "",
    gradoPendiente: null,
    nivelPendiente: "",
    gradoActual: null,
    gradoTituloMostrar: "",
    nivelActual: "",
    cantidadEjercicios: 10,
    listaSesion: [],
    indiceActual: 0,
    aciertos: 0,
    respondido: false,
    temporizadorAvance: null
};

let musicaCtx = null;
let musicaInterval = null;
let musicaActiva = false;

function alternarMusica() {
    const btn = document.getElementById("btnMusica");
    if (musicaActiva) {
        musicaActiva = false;
        if (musicaInterval) clearInterval(musicaInterval);
        if (musicaCtx) {
            musicaCtx.close().catch(() => {});
            musicaCtx = null;
        }
        btn.textContent = "🎵 Música: OFF";
        btn.classList.remove("musica-activa");
        return;
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    musicaCtx = new AudioCtx();
    musicaActiva = true;
    btn.textContent = "🎶 Música: ON";
    btn.classList.add("musica-activa");

    const acordes = [
        [261.63, 329.63, 392.00, 493.88],
        [220.00, 261.63, 329.63, 392.00],
        [174.61, 220.00, 261.63, 329.63],
        [196.00, 246.94, 293.66, 392.00]
    ];
    let paso = 0;

    const tocarAcorde = () => {
        if (!musicaActiva || !musicaCtx) return;
        const notas = acordes[paso % acordes.length];
        paso++;
        const ahora = musicaCtx.currentTime;

        notas.forEach((freq, idx) => {
            const osc = musicaCtx.createOscillator();
            const gain = musicaCtx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, ahora + idx * 0.12);

            gain.gain.setValueAtTime(0.0001, ahora + idx * 0.12);
            gain.gain.exponentialRampToValueAtTime(0.025, ahora + idx * 0.12 + 0.6);
            gain.gain.exponentialRampToValueAtTime(0.0001, ahora + 3.6);

            osc.connect(gain);
            gain.connect(musicaCtx.destination);
            osc.start(ahora + idx * 0.12);
            osc.stop(ahora + 3.7);
        });
    };

    tocarAcorde();
    musicaInterval = setInterval(tocarAcorde, 3800);
}

document.addEventListener("DOMContentLoaded", () => {
    BASE_DATOS_COMPLETA = construirBaseDatosUnificada();
    renderizarTarjetasGrados();
    configurarEventos();
    configurarModalReglas();
    actualizarResumenParticipacionUI();
    registrarServiceWorker();
});

function configurarModalReglas() {
    const modalReglas = document.getElementById("modalReglas");
    const btnAbrir = document.getElementById("btnAbrirReglas");
    const btnCerrar = document.getElementById("btnCerrarReglas");

    btnAbrir.addEventListener("click", () => {
        modalReglas.classList.remove("oculto");
    });

    btnCerrar.addEventListener("click", () => {
        modalReglas.classList.add("oculto");
    });

    modalReglas.addEventListener("click", (e) => {
        if (e.target === modalReglas) {
            modalReglas.classList.add("oculto");
        }
    });

    document.querySelectorAll(".regla-titulo").forEach(btn => {
        btn.addEventListener("click", () => {
            const detalle = btn.nextElementSibling;
            const span = btn.querySelector("span");
            const abierto = !detalle.classList.contains("oculto");
            detalle.classList.toggle("oculto");
            span.textContent = abierto ? "+" : "−";
        });
    });
}

function compartirPorWhatsApp() {
    const url = window.location.href;
    const mensaje = `📚 ¡Practica inglés gratis en nuestra Aula Virtual Interactiva (1.º EGB a 3.º Bachillerato)! Ingresa aquí: ${url}`;
    const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(mensaje)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
}

function renderizarTarjetasGrados() {
    const gridEscuela = document.getElementById("gridEscuela");
    const gridColegio = document.getElementById("gridColegio");

    gridEscuela.innerHTML = gradosEscuela.map(g => crearHTMLTarjeta(g, "Escuela")).join("");
    gridColegio.innerHTML = gradosColegio.map(g => crearHTMLTarjeta(g, "Colegio")).join("");

    document.querySelectorAll(".grado-card").forEach(card => {
        card.addEventListener("click", () => {
            solicitarNombreAntesDeIniciar(card.dataset.grado, card.dataset.titulo, card.dataset.nivel);
        });
    });
}

function crearHTMLTarjeta(grado, nivel) {
    const totalDisp = BASE_DATOS_COMPLETA[grado.id] ? BASE_DATOS_COMPLETA[grado.id].length : 0;
    return `
        <article class="grado-card" data-grado="${grado.id}" data-titulo="${grado.nombre}" data-nivel="${nivel}" style="--card-accent: ${grado.color}">
            <div class="grado-icon" style="background: ${grado.color}18; color: ${grado.color}">${grado.icono}</div>
            <div class="grado-body">
                <h3>${grado.nombre}</h3>
                <p class="sub-en">${grado.subEn}</p>
                <p class="sub-es">🇪🇸 ${grado.subEs}</p>
                <span class="grado-count">${totalDisp} actividades interactivas</span>
            </div>
        </article>
    `;
}

function solicitarNombreAntesDeIniciar(gradoId, tituloMostrar, nivel) {
    estado.gradoPendiente = gradoId;
    estado.gradoTituloMostrar = tituloMostrar;
    estado.nivelPendiente = nivel;

    const modal = document.getElementById("modalNombre");
    const input = document.getElementById("inputNombreEstudiante");
    document.getElementById("nombreGradoModal").textContent = tituloMostrar;
    document.getElementById("errorNombre").classList.add("oculto");

    if (estado.estudianteNombre) {
        input.value = estado.estudianteNombre;
    }

    modal.classList.remove("oculto");
    setTimeout(() => input.focus(), 60);
}

function confirmarNombreYComenzar() {
    const input = document.getElementById("inputNombreEstudiante");
    const errorEl = document.getElementById("errorNombre");
    const nombreLimpio = input.value.trim();

    if (!nombreLimpio || nombreLimpio.length < 2) {
        errorEl.classList.remove("oculto");
        input.focus();
        return;
    }

    errorEl.classList.add("oculto");
    estado.estudianteNombre = nombreLimpio;
    document.getElementById("modalNombre").classList.add("oculto");

    const badgeEst = document.getElementById("badgeEstudianteActivo");
    badgeEst.textContent = `👤 ${estado.estudianteNombre}`;
    badgeEst.classList.remove("oculto");

    iniciarGrado(estado.gradoPendiente, estado.gradoTituloMostrar, estado.nivelPendiente);
}

function configurarEventos() {
    document.getElementById("btnMusica").addEventListener("click", alternarMusica);
    document.getElementById("btnWhatsAppModal").addEventListener("click", compartirPorWhatsApp);

    document.getElementById("btnConfirmarInicio").addEventListener("click", confirmarNombreYComenzar);
    document.getElementById("inputNombreEstudiante").addEventListener("keydown", (e) => {
        if (e.key === "Enter") confirmarNombreYComenzar();
    });
    document.getElementById("btnCerrarNombre").addEventListener("click", () => {
        document.getElementById("modalNombre").classList.add("oculto");
    });

    const abrirStats = () => {
        actualizarResumenParticipacionUI();
        document.getElementById("modalEstadisticas").classList.remove("oculto");
    };
    document.getElementById("btnEstadisticas").addEventListener("click", abrirStats);
    document.getElementById("btnVerStatsInicio").addEventListener("click", abrirStats);
    document.getElementById("btnVerStatsResumen").addEventListener("click", abrirStats);
    document.getElementById("btnCerrarStats").addEventListener("click", () => {
        document.getElementById("modalEstadisticas").classList.add("oculto");
    });

    document.getElementById("btnVolverInicio").addEventListener("click", volverAInicio);
    document.getElementById("btnOtroGrado").addEventListener("click", volverAInicio);
    document.getElementById("btnReiniciar").addEventListener("click", () => iniciarSesionPractica());

    document.querySelectorAll(".btn-modo").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".btn-modo").forEach(b => b.classList.remove("activo"));
            btn.classList.add("activo");
            estado.cantidadEjercicios = parseInt(btn.dataset.cantidad, 10);
            iniciarSesionPractica();
        });
    });

    // Botón de traducción (solo activo para Preparatoria a 7.º Grado)
    document.getElementById("btnMostrarTraduccion").addEventListener("click", () => {
        if (!GRADOS_CON_TRADUCCION.includes(estado.gradoActual)) return;
        const tradEl = document.getElementById("traduccionPregunta");
        const btnTrad = document.getElementById("btnMostrarTraduccion");
        const estaOculto = tradEl.classList.toggle("oculto");
        btnTrad.textContent = estaOculto ? "🇪🇸 Ver traducción" : "🙈 Ocultar traducción";
    });

    document.getElementById("btnEscucharPregunta").addEventListener("click", () => {
        const ej = estado.listaSesion[estado.indiceActual];
        if (!ej) return;
        const textoLimpio = (ej.pregunta || "").replace(/___+/g, "blank");
        hablarEnIngles(textoLimpio);
    });

    const modalQR = document.getElementById("modalQR");
    document.getElementById("btnAbrirQR").addEventListener("click", () => {
        const url = window.location.href;
        document.getElementById("inputUrlApp").value = url;
        document.getElementById("imgCodigoQR").src = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(url)}`;
        modalQR.classList.remove("oculto");
    });

    document.getElementById("btnCerrarQR").addEventListener("click", () => modalQR.classList.add("oculto"));
    modalQR.addEventListener("click", (e) => {
        if (e.target === modalQR) modalQR.classList.add("oculto");
    });

    document.getElementById("btnCopiarUrl").addEventListener("click", () => {
        const input = document.getElementById("inputUrlApp");
        input.select();
        navigator.clipboard?.writeText(input.value);
        const msg = document.getElementById("msgCopiado");
        msg.classList.remove("oculto");
        setTimeout(() => msg.classList.add("oculto"), 2500);
    });

    let deferredPrompt;
    const btnInstalar = document.getElementById("btnInstalarApp");
    window.addEventListener("beforeinstallprompt", (e) => {
        e.preventDefault();
        deferredPrompt = e;
        btnInstalar.classList.remove("oculto");
    });

    btnInstalar.addEventListener("click", async () => {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        await deferredPrompt.userChoice;
        deferredPrompt = null;
        btnInstalar.classList.add("oculto");
    });
}

function hablarEnIngles(texto) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(texto);
    utter.lang = "en-US";
    utter.rate = 0.92;
    window.speechSynthesis.speak(utter);
}

function iniciarGrado(gradoId, tituloMostrar, nivel) {
    if (!estado.estudianteNombre) {
        solicitarNombreAntesDeIniciar(gradoId, tituloMostrar, nivel);
        return;
    }

    estado.gradoActual = gradoId;
    estado.gradoTituloMostrar = tituloMostrar;
    estado.nivelActual = nivel;

    document.getElementById("vistaInicio").className = "vista-oculta";
    document.getElementById("vistaPractica").className = "vista-activa";
    document.getElementById("btnVolverInicio").classList.remove("oculto");

    document.getElementById("badgeNivel").textContent = nivel;
    document.getElementById("tituloGradoActual").textContent = tituloMostrar;

    const btnTrad = document.getElementById("btnMostrarTraduccion");
    if (GRADOS_CON_TRADUCCION.includes(gradoId)) {
        btnTrad.classList.remove("oculto");
        btnTrad.textContent = "🇪🇸 Ver traducción";
    } else {
        btnTrad.classList.add("oculto");
    }

    iniciarSesionPractica();
}

function volverAInicio() {
    if (estado.temporizadorAvance) clearTimeout(estado.temporizadorAvance);
    window.speechSynthesis?.cancel();
    document.getElementById("vistaPractica").className = "vista-oculta";
    document.getElementById("vistaInicio").className = "vista-activa";
    document.getElementById("btnVolverInicio").classList.add("oculto");
    actualizarResumenParticipacionUI();
}

function iniciarSesionPractica() {
    if (estado.temporizadorAvance) clearTimeout(estado.temporizadorAvance);

    const banco = BASE_DATOS_COMPLETA[estado.gradoActual]
        ? [...BASE_DATOS_COMPLETA[estado.gradoActual]]
        : [];

    const mezclados = mezclarArray(banco);
    const total = Math.min(estado.cantidadEjercicios, mezclados.length);

    estado.listaSesion = mezclados.slice(0, total);
    estado.indiceActual = 0;
    estado.aciertos = 0;
    estado.respondido = false;

    document.getElementById("tarjetaResumen").classList.add("oculto");
    document.getElementById("tarjetaEjercicio").classList.remove("oculto");
    document.getElementById("numTotal").textContent = total;
    document.getElementById("puntosActuales").textContent = "0";

    mostrarEjercicioActual();
}

function mostrarEjercicioActual() {
    const ej = estado.listaSesion[estado.indiceActual];
    if (!ej) {
        document.getElementById("textoPregunta").textContent = "No hay ejercicios disponibles para este nivel todavía.";
        return;
    }

    estado.respondido = false;
    const num = estado.indiceActual + 1;
    const total = estado.listaSesion.length;

    document.getElementById("numActual").textContent = num;
    document.getElementById("barraProgreso").style.width = `${((num - 1) / total) * 100}%`;

    document.getElementById("temaEjercicio").textContent = ej.tema;
    document.getElementById("textoPregunta").textContent = ej.pregunta;

    const visualPrompt = document.getElementById("apoyoVisualPregunta");
    if (ej.img) {
        visualPrompt.textContent = ej.img;
        visualPrompt.classList.remove("oculto");
    } else {
        visualPrompt.classList.add("oculto");
    }

    // Configurar traducción en español de TODA la pregunta (solo Preparatoria a 7.º Grado)
    const tradEl = document.getElementById("traduccionPregunta");
    const btnTrad = document.getElementById("btnMostrarTraduccion");
    tradEl.classList.add("oculto");

    if (GRADOS_CON_TRADUCCION.includes(estado.gradoActual)) {
        btnTrad.classList.remove("oculto");
        btnTrad.textContent = "🇪🇸 Ver traducción";
        const preguntaTraducida = traducirPreguntaCompletaAlEspanol(ej);
        tradEl.textContent = `🇪🇸 Traducción: ${preguntaTraducida}`;
    } else {
        btnTrad.classList.add("oculto");
        tradEl.textContent = "";
    }

    const cajaFeedback = document.getElementById("cajaFeedback");
    cajaFeedback.classList.add("oculto");
    cajaFeedback.classList.remove("correcto", "incorrecto");

    const badgeTipo = document.getElementById("tipoEjercicioBadge");
    badgeTipo.textContent = ej.pregunta.includes("___") ? "🧩 Completar Espacios" : "🔘 Selección Múltiple";

    renderizarOpcionesSoloIngles(ej, document.getElementById("contenedorOpciones"));
}

function renderizarOpcionesSoloIngles(ej, contenedor) {
    const lista = mezclarArray([...ej.opciones]);
    contenedor.innerHTML = lista.map((op, idx) => {
        const visual = obtenerApoyoVisualOpcion(op, estado.gradoActual, ej.tema);
        const claseKid = ["preparatoria", "grado2", "grado3"].includes(estado.gradoActual) ? `kid-card-${idx % 4}` : "";
        return `
            <button type="button" class="btn-opcion ${claseKid} ${visual.claseExtra}" ${visual.estilo} data-valor="${op.texto.replace(/"/g, '&quot;')}">
                ${visual.htmlExtra}
                <span class="opcion-palabra">${op.texto}</span>
            </button>
        `;
    }).join("");

    contenedor.querySelectorAll(".btn-opcion").forEach(btn => {
        btn.addEventListener("click", () => {
            if (estado.respondido) return;
            contenedor.querySelectorAll(".btn-opcion").forEach(b => b.disabled = true);
            const val = btn.dataset.valor;
            const esCorrecta = val.trim().toLowerCase() === ej.respuesta.trim().toLowerCase();
            btn.classList.add(esCorrecta ? "opcion-correcta" : "opcion-incorrecta");
            if (!esCorrecta) {
                contenedor.querySelectorAll(".btn-opcion").forEach(b => {
                    if (b.dataset.valor.trim().toLowerCase() === ej.respuesta.trim().toLowerCase()) {
                        b.classList.add("opcion-correcta");
                    }
                });
            }
            hablarEnIngles(ej.respuesta);
            procesarResultadoYAvanzarAutomatico(esCorrecta);
        });
    });
}

function procesarResultadoYAvanzarAutomatico(esCorrecta) {
    estado.respondido = true;
    const ej = estado.listaSesion[estado.indiceActual];

    if (esCorrecta) {
        estado.aciertos++;
        document.getElementById("puntosActuales").textContent = estado.aciertos;
    }

    const cajaFeedback = document.getElementById("cajaFeedback");
    cajaFeedback.classList.remove("oculto");
    cajaFeedback.classList.add(esCorrecta ? "correcto" : "incorrecto");

    document.getElementById("feedbackIcono").textContent = esCorrecta ? "🎉" : "💡";
    document.getElementById("feedbackTitulo").textContent = esCorrecta
        ? `¡Correcto! "${ej.respuesta}"`
        : `Respuesta correcta: "${ej.respuesta}"`;

    document.getElementById("feedbackExplicacion").innerHTML = `<strong>📘 Explicación:</strong> ${ej.explicacion}`;

    estado.temporizadorAvance = setTimeout(() => {
        avanzarSiguiente();
    }, 2400);
}

function avanzarSiguiente() {
    window.speechSynthesis?.cancel();
    estado.indiceActual++;
    if (estado.indiceActual >= estado.listaSesion.length) {
        mostrarResumenFinal();
    } else {
        mostrarEjercicioActual();
    }
}

function mostrarResumenFinal() {
    const total = estado.listaSesion.length;
    const correctas = estado.aciertos;
    const incorrectas = total - correctas;
    const porcentaje = total > 0 ? Math.round((correctas / total) * 100) : 0;

    registrarParticipacionEnHistorial({
        nombre: estado.estudianteNombre,
        grado: estado.gradoTituloMostrar,
        correctas,
        total,
        porcentaje,
        fecha: new Date().toLocaleString("es-EC", { dateStyle: "short", timeStyle: "short" })
    });

    document.getElementById("barraProgreso").style.width = "100%";
    document.getElementById("tarjetaEjercicio").classList.add("oculto");
    document.getElementById("tarjetaResumen").classList.remove("oculto");

    document.getElementById("resumenNombreEstudiante").textContent = `Estudiante: ${estado.estudianteNombre} • ${estado.gradoTituloMostrar}`;
    document.getElementById("resCorrectas").textContent = correctas;
    document.getElementById("resIncorrectas").textContent = incorrectas;
    document.getElementById("resPorcentaje").textContent = `${porcentaje}%`;

    let mensaje = "";
    let icono = "🏆";
    if (porcentaje >= 90) {
        mensaje = "¡Excelente trabajo! Dominas este nivel con sobresaliente precisión.";
        icono = "🏆";
    } else if (porcentaje >= 70) {
        mensaje = "¡Muy bien! Sigue practicando para alcanzar el 100 %.";
        icono = "🌟";
    } else {
        mensaje = "¡Buen intento! Consulta las Reglas de Oro y vuelve a intentarlo.";
        icono = "💪";
    }

    document.getElementById("iconoTrofeo").textContent = icono;
    document.getElementById("mensajeFinal").textContent = mensaje;
}

function obtenerHistorialParticipacion() {
    try {
        return JSON.parse(localStorage.getItem("english_interactive_participacion") || "[]");
    } catch {
        return [];
    }
}

function registrarParticipacionEnHistorial(registro) {
    const lista = obtenerHistorialParticipacion();
    lista.unshift(registro);
    localStorage.setItem("english_interactive_participacion", JSON.stringify(lista.slice(0, 50)));
    actualizarResumenParticipacionUI();
}

function actualizarResumenParticipacionUI() {
    const lista = obtenerHistorialParticipacion();
    const totalSesiones = lista.length;
    const unicos = new Set(lista.map(r => r.nombre.toLowerCase())).size;
    const promedio = totalSesiones > 0
        ? Math.round(lista.reduce((acc, r) => acc + r.porcentaje, 0) / totalSesiones)
        : 0;

    const elTotalPart = document.getElementById("inicioTotalPart");
    const elUltimo = document.getElementById("inicioUltimoEstudiante");
    if (elTotalPart) elTotalPart.textContent = totalSesiones;
    if (elUltimo && lista.length > 0) {
        elUltimo.textContent = `Última participación: ${lista[0].nombre} (${lista[0].grado} — ${lista[0].porcentaje}%)`;
    }

    const stEst = document.getElementById("statTotalEstudiantes");
    const stSes = document.getElementById("statTotalSesiones");
    const stProm = document.getElementById("statPromedioGlobal");
    if (stEst) stEst.textContent = unicos;
    if (stSes) stSes.textContent = totalSesiones;
    if (stProm) stProm.textContent = `${promedio}%`;

    const contLista = document.getElementById("listaHistorialParticipacion");
    if (!contLista) return;

    if (lista.length === 0) {
        contLista.innerHTML = `<p class="sin-datos">Aún no hay prácticas registradas. ¡Ingresa tu nombre en un aula para participar!</p>`;
        return;
    }

    contLista.innerHTML = lista.map(item => `
        <div class="historial-item">
            <div>
                <strong>👤 ${item.nombre}</strong>
                <small>${item.grado} • ${item.correctas}/${item.total} aciertos • ${item.fecha}</small>
            </div>
            <span class="historial-score">${item.porcentaje}%</span>
        </div>
    `).join("");
}

function mezclarArray(arr) {
    const copia = [...arr];
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
}

function registrarServiceWorker() {
    if ("serviceWorker" in navigator) {
        navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
}
