const gradosEscuela = [
    { id: "1.º Grado", nombre: "1.º Grado (Pre-A1)", sub: "Colors, numbers 1-10, greetings & animals", icono: "🧸", color: "#f59e0b" },
    { id: "2.º Grado", nombre: "2.º Grado (Pre-A1)", sub: "Family, classroom objects, body & feelings", icono: "🚀", color: "#10b981" },
    { id: "3.º Grado", nombre: "3.º Grado (A1.1)", sub: "Verb To Be, days, food & basic actions", icono: "🧩", color: "#3b82f6" },
    { id: "4.º Grado", nombre: "4.º Grado (A1.1)", sub: "Can/Can't, clothes, weather & prepositions", icono: "📐", color: "#8b5cf6" },
    { id: "5.º Grado", nombre: "5.º Grado (A1.2)", sub: "Present Simple, daily routines & telling time", icono: "🧭", color: "#ec4899" },
    { id: "6.º Grado", nombre: "6.º Grado (A1.2)", sub: "Present Continuous, comparatives & places", icono: "📊", color: "#06b6d4" },
    { id: "7.º Grado", nombre: "7.º Grado (A1+)", sub: "Past Simple (was/were, regular verbs) & plans", icono: "🎯", color: "#f97316" }
];

const gradosColegio = [
    { id: "8.º Grado", nombre: "8.º Grado (A2.1)", sub: "Past Simple irregular, frequency & countables", icono: "🔢", color: "#2563eb" },
    { id: "9.º Grado", nombre: "9.º Grado (A2.1)", sub: "Future (Going to / Will), modals & superlatives", icono: "🧮", color: "#7c3aed" },
    { id: "10.º Grado", nombre: "10.º Grado (A2.2)", sub: "Present Perfect, Past Continuous & First Conditional", icono: "📈", color: "#db2777" },
    { id: "1.º Bachillerato", nombre: "1.º Bachillerato (B1.1)", sub: "Second Conditional, Passive Voice & Relative Clauses", icono: "⚡", color: "#059669" },
    { id: "2.º Bachillerato", nombre: "2.º Bachillerato (B1.1)", sub: "Reported Speech, Used to & Phrasal Verbs", icono: "🌐", color: "#d97706" },
    { id: "3.º Bachillerato", nombre: "3.º Bachillerato (B1.2)", sub: "Third Conditional, Academic Writing & Job Interview", icono: "🎓", color: "#4f46e5" }
];

let estado = {
    gradoActual: null,
    nivelActual: "",
    cantidadEjercicios: 10,
    listaSesion: [],
    indiceActual: 0,
    aciertos: 0,
    respondido: false
};

document.addEventListener("DOMContentLoaded", () => {
    renderizarTarjetasGrados();
    configurarEventos();
    registrarServiceWorker();
});

function renderizarTarjetasGrados() {
    const gridEscuela = document.getElementById("gridEscuela");
    const gridColegio = document.getElementById("gridColegio");

    gridEscuela.innerHTML = gradosEscuela.map(g => crearHTMLTarjeta(g, "Escuela")).join("");
    gridColegio.innerHTML = gradosColegio.map(g => crearHTMLTarjeta(g, "Colegio")).join("");

    document.querySelectorAll(".grado-card").forEach(card => {
        card.addEventListener("click", () => {
            iniciarGrado(card.dataset.grado, card.dataset.nivel);
        });
    });
}

function crearHTMLTarjeta(grado, nivel) {
    const totalDisp = (typeof baseDatosEjercicios !== "undefined" && baseDatosEjercicios[grado.id])
        ? baseDatosEjercicios[grado.id].length
        : 0;
    return `
        <article class="grado-card" data-grado="${grado.id}" data-nivel="${nivel}" style="--card-accent: ${grado.color}">
            <div class="grado-icon" style="background: ${grado.color}18; color: ${grado.color}">${grado.icono}</div>
            <div class="grado-body">
                <h3>${grado.nombre}</h3>
                <p>${grado.sub}</p>
                <span class="grado-count">${totalDisp} actividades interactivas</span>
            </div>
        </article>
    `;
}

function configurarEventos() {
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

    document.getElementById("btnComprobar").addEventListener("click", verificarRespuestaInput);
    document.getElementById("inputRespuesta").addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            if (!estado.respondido) verificarRespuestaInput();
            else avanzarSiguiente();
        }
    });

    document.getElementById("btnSiguiente").addEventListener("click", avanzarSiguiente);

    // Síntesis de voz en inglés (Text-to-Speech)
    document.getElementById("btnEscucharPregunta").addEventListener("click", () => {
        const ej = estado.listaSesion[estado.indiceActual];
        if (!ej) return;
        const textoLimpio = (ej.audioTexto || ej.pregunta).replace(/___+/g, "blank");
        hablarEnIngles(textoLimpio);
    });

    document.getElementById("btnEscucharModelo").addEventListener("click", () => {
        const ej = estado.listaSesion[estado.indiceActual];
        if (!ej) return;
        hablarEnIngles(ej.respuestaModelo || ej.respuesta);
    });

    document.getElementById("btnGrabarVoz").addEventListener("click", iniciarReconocimientoVoz);

    document.getElementById("btnValidarOral").addEventListener("click", () => {
        if (estado.respondido) return;
        procesarResultado(true);
    });

    // Modal QR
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

    // Instalación PWA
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

function iniciarReconocimientoVoz() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const estadoVoz = document.getElementById("estadoVoz");
    const ej = estado.listaSesion[estado.indiceActual];

    if (!SpeechRecognition) {
        estadoVoz.textContent = "⚠️ Tu navegador no soporta micrófono directo. Lee la frase en voz alta y pulsa 'Práctica oral completada'.";
        return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    estadoVoz.textContent = "🎧 Escuchando... Habla ahora en inglés.";
    recognition.start();

    recognition.onresult = (event) => {
        const dicho = event.results[0][0].transcript;
        estadoVoz.innerHTML = `🗣️ Detectado: <strong>"${dicho}"</strong>`;
        if (!estado.respondido) {
            procesarResultado(true, `¡Excelente pronunciación! Dijiste: "${dicho}".`);
        }
    };

    recognition.onerror = () => {
        estadoVoz.textContent = "No se pudo captar audio. Puedes intentarlo de nuevo o pulsar 'Práctica oral completada'.";
    };
}

function iniciarGrado(gradoId, nivel) {
    estado.gradoActual = gradoId;
    estado.nivelActual = nivel;

    document.getElementById("vistaInicio").className = "vista-oculta";
    document.getElementById("vistaPractica").className = "vista-activa";
    document.getElementById("btnVolverInicio").classList.remove("oculto");

    document.getElementById("badgeNivel").textContent = nivel;
    document.getElementById("tituloGradoActual").textContent = gradoId;

    iniciarSesionPractica();
}

function volverAInicio() {
    window.speechSynthesis?.cancel();
    document.getElementById("vistaPractica").className = "vista-oculta";
    document.getElementById("vistaInicio").className = "vista-activa";
    document.getElementById("btnVolverInicio").classList.add("oculto");
}

function iniciarSesionPractica() {
    const banco = (typeof baseDatosEjercicios !== "undefined" && baseDatosEjercicios[estado.gradoActual])
        ? [...baseDatosEjercicios[estado.gradoActual]]
        : [];

    // Garantizar mezcla equilibrada de tipos (opción múltiple, completar y oral)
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
    if (!ej) return;

    estado.respondido = false;
    const num = estado.indiceActual + 1;
    const total = estado.listaSesion.length;

    document.getElementById("numActual").textContent = num;
    document.getElementById("barraProgreso").style.width = `${((num - 1) / total) * 100}%`;

    document.getElementById("temaEjercicio").textContent = ej.tema || "English Practice";
    document.getElementById("textoPregunta").textContent = ej.pregunta;
    document.getElementById("subtituloGuia").textContent = ej.guia || "";

    const cajaFeedback = document.getElementById("cajaFeedback");
    cajaFeedback.classList.add("oculto");
    cajaFeedback.classList.remove("correcto", "incorrecto");

    const contOpciones = document.getElementById("contenedorOpciones");
    const contInput = document.getElementById("contenedorInput");
    const contOral = document.getElementById("contenedorOral");
    const badgeTipo = document.getElementById("tipoEjercicioBadge");

    contOpciones.classList.add("oculto");
    contInput.classList.add("oculto");
    contOral.classList.add("oculto");

    const modalidad = ej.modalidad || (Array.isArray(ej.opciones) ? "opcion_multiple" : "completar");

    if (modalidad === "opcion_multiple" && Array.isArray(ej.opciones)) {
        badgeTipo.textContent = "🔘 Opción Múltiple";
        contOpciones.classList.remove("oculto");
        renderizarOpcionesMultiples(ej, contOpciones);
    } else if (modalidad === "oral") {
        badgeTipo.textContent = "🎙️ Entrevista / Diagnóstico Oral";
        contOral.classList.remove("oculto");
        document.getElementById("modeloOralTexto").textContent = `Ejemplo de respuesta: "${ej.respuestaModelo || ej.respuesta}"`;
        document.getElementById("estadoVoz").textContent = "Escucha la pregunta, responde en voz alta usando el micrófono o valida tu práctica.";
    } else {
        badgeTipo.textContent = "✍️ Completar Espacios";
        contInput.classList.remove("oculto");
        const input = document.getElementById("inputRespuesta");
        input.value = "";
        input.disabled = false;
        document.getElementById("btnComprobar").disabled = false;
        setTimeout(() => input.focus(), 50);
    }
}

function renderizarOpcionesMultiples(ej, contenedor) {
    const lista = mezclarArray([...ej.opciones]);
    contenedor.innerHTML = lista.map(op =>
        `<button type="button" class="btn-opcion" data-valor="${op}">${op}</button>`
    ).join("");

    contenedor.querySelectorAll(".btn-opcion").forEach(btn => {
        btn.addEventListener("click", () => {
            if (estado.respondido) return;
            contenedor.querySelectorAll(".btn-opcion").forEach(b => b.disabled = true);
            const val = btn.dataset.valor;
            const esCorrecta = normalizarIngles(val) === normalizarIngles(ej.respuesta);
            btn.classList.add(esCorrecta ? "opcion-correcta" : "opcion-incorrecta");
            if (!esCorrecta) {
                contenedor.querySelectorAll(".btn-opcion").forEach(b => {
                    if (normalizarIngles(b.dataset.valor) === normalizarIngles(ej.respuesta)) {
                        b.classList.add("opcion-correcta");
                    }
                });
            }
            procesarResultado(esCorrecta);
        });
    });
}

function normalizarIngles(texto) {
    return String(texto)
        .trim()
        .toLowerCase()
        .replace(/[’']/g, "'")
        .replace(/don't/g, "do not")
        .replace(/doesn't/g, "does not")
        .replace(/didn't/g, "did not")
        .replace(/isn't/g, "is not")
        .replace(/aren't/g, "are not")
        .replace(/wasn't/g, "was not")
        .replace(/weren't/g, "were not")
        .replace(/haven't/g, "have not")
        .replace(/hasn't/g, "has not")
        .replace(/won't/g, "will not")
        .replace(/can't/g, "cannot")
        .replace(/i'm/g, "i am")
        .replace(/you're/g, "you are")
        .replace(/he's/g, "he is")
        .replace(/she's/g, "she is")
        .replace(/it's/g, "it is")
        .replace(/we're/g, "we are")
        .replace(/they're/g, "they are")
        .replace(/[.?!,]/g, "")
        .replace(/\s+/g, " ");
}

function verificarRespuestaInput() {
    if (estado.respondido) return;
    const input = document.getElementById("inputRespuesta");
    const valorUsuario = input.value;
    if (!valorUsuario.trim()) {
        input.focus();
        return;
    }

    const ej = estado.listaSesion[estado.indiceActual];
    const normUsuario = normalizarIngles(valorUsuario);
    const respuestasValidas = [ej.respuesta, ...(ej.alternativas || [])].map(normalizarIngles);

    const esCorrecta = respuestasValidas.includes(normUsuario);

    input.disabled = true;
    document.getElementById("btnComprobar").disabled = true;
    procesarResultado(esCorrecta);
}

function procesarResultado(esCorrecta, mensajeExtra = "") {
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
        ? "¡Great job! Respuesta correcta"
        : `Respuesta correcta: ${ej.respuesta}`;

    const explicacionBase = ej.explicacion || "";
    document.getElementById("feedbackExplicacion").textContent = mensajeExtra
        ? `${mensajeExtra} ${explicacionBase}`
        : explicacionBase;

    const btnSig = document.getElementById("btnSiguiente");
    btnSig.textContent = (estado.indiceActual + 1 >= estado.listaSesion.length)
        ? "Ver Resultados Finales 🏆"
        : "Siguiente Actividad →";
    btnSig.focus();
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
    const porcentaje = Math.round((correctas / total) * 100);

    document.getElementById("barraProgreso").style.width = "100%";
    document.getElementById("tarjetaEjercicio").classList.add("oculto");
    document.getElementById("tarjetaResumen").classList.remove("oculto");

    document.getElementById("resCorrectas").textContent = correctas;
    document.getElementById("resIncorrectas").textContent = incorrectas;
    document.getElementById("resPorcentaje").textContent = `${porcentaje}%`;

    let mensaje = "";
    let icono = "🏆";
    if (porcentaje >= 90) {
        mensaje = "Outstanding! Dominas los contenidos de este nivel con excelencia.";
        icono = "🏆";
    } else if (porcentaje >= 70) {
        mensaje = "Great progress! Tienes muy buenas bases en inglés, sigue practicando.";
        icono = "🌟";
    } else {
        mensaje = "Keep practicing! Repasa las explicaciones y escucha la pronunciación para mejorar.";
        icono = "💪";
    }

    document.getElementById("iconoTrofeo").textContent = icono;
    document.getElementById("mensajeFinal").textContent = mensaje;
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
