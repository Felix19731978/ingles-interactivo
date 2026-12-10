const gradosEscuela = [
    { id: "1.º Grado", nombre: "1.º Grado (Pre-A1)", subEn: "Colors, numbers 1-10, greetings & animals", subEs: "Colores, números del 1 al 10, saludos y animales", icono: "🧸", color: "#10b981" },
    { id: "2.º Grado", nombre: "2.º Grado (Pre-A1)", subEn: "Family, classroom objects, body & feelings", subEs: "Familia, objetos del aula, cuerpo y emociones", icono: "🚀", color: "#059669" },
    { id: "3.º Grado", nombre: "3.º Grado (A1.1)", subEn: "Verb To Be, days, food & basic actions", subEs: "Verbo To Be, días, alimentos y acciones básicas", icono: "🧩", color: "#14b8a6" },
    { id: "4.º Grado", nombre: "4.º Grado (A1.1)", subEn: "Can/Can't, clothes, weather & prepositions", subEs: "Habilidades (Can), ropa, clima y preposiciones", icono: "📐", color: "#0d9488" },
    { id: "5.º Grado", nombre: "5.º Grado (A1.2)", subEn: "Present Simple, daily routines & telling time", subEs: "Presente Simple, rutinas diarias y la hora", icono: "🧭", color: "#16a34a" },
    { id: "6.º Grado", nombre: "6.º Grado (A1.2)", subEn: "Present Continuous, comparatives & places", subEs: "Presente Continuo, comparativos y lugares", icono: "📊", color: "#15803d" },
    { id: "7.º Grado", nombre: "7.º Grado (A1+)", subEn: "Past Simple (was/were, regular verbs) & plans", subEs: "Pasado Simple (was/were, verbos regulares) y planes", icono: "🎯", color: "#047857" }
];

const gradosColegio = [
    { id: "8.º Grado", nombre: "8.º Grado (A2.1)", subEn: "Past Simple irregular, frequency & countables", subEs: "Pasado irregular, frecuencia y contables/incontables", icono: "🔢", color: "#059669" },
    { id: "9.º Grado", nombre: "9.º Grado (A2.1)", subEn: "Present Perfect, First Conditional & For/Since", subEs: "Presente Perfecto, Primer Condicional y For/Since", icono: "🧮", color: "#0d9488" },
    { id: "10.º Grado", nombre: "10.º Grado (A2.2)", subEn: "Used to, Second Conditional & Passive Voice", subEs: "Hábitos pasados (Used to), Segundo Condicional y Voz Pasiva", icono: "📈", color: "#10b981" },
    { id: "1.º Bachillerato", nombre: "1.º Bachillerato (B1.1)", subEn: "Past Perfect, Reported Speech & Relative Clauses", subEs: "Pasado Perfecto, Estilo Indirecto y Cláusulas Relativas", icono: "⚡", color: "#047857" },
    { id: "2.º Bachillerato", nombre: "2.º Bachillerato (B1.1)", subEn: "Third Conditional, Wishes & Phrasal Verbs", subEs: "Tercer Condicional, Deseos y Verbos Frasales", icono: "🌐", color: "#15803d" },
    { id: "3.º Bachillerato", nombre: "3.º Bachillerato (B1.2)", subEn: "Future Perfect, Academic English & Job Interview", subEs: "Futuro Perfecto, Inglés Académico y Entrevista Laboral", icono: "🎓", color: "#065f46" }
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
    configurarPanelReglas();
    registrarServiceWorker();
});

function configurarPanelReglas() {
    const btnToggle = document.getElementById("btnToggleReglas");
    const panel = document.getElementById("panelContenidoReglas");
    const flecha = document.getElementById("flechaReglas");

    btnToggle.addEventListener("click", () => {
        const oculto = panel.classList.toggle("oculto");
        btnToggle.setAttribute("aria-expanded", String(!oculto));
        flecha.textContent = oculto ? "▶" : "▼";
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
                <p class="sub-en">${grado.subEn}</p>
                <p class="sub-es">🇪🇸 ${grado.subEs}</p>
                <span class="grado-count">${totalDisp} actividades con traducción</span>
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

    document.getElementById("btnSiguiente").addEventListener("click", avanzarSiguiente);

    // Síntesis de voz en inglés
    document.getElementById("btnEscucharPregunta").addEventListener("click", () => {
        const ej = estado.listaSesion[estado.indiceActual];
        if (!ej) return;
        const textoLimpio = (ej.pregunta || "").replace(/___+/g, "blank");
        hablarEnIngles(textoLimpio);
    });

    document.getElementById("btnEscucharModelo").addEventListener("click", () => {
        const ej = estado.listaSesion[estado.indiceActual];
        if (!ej) return;
        hablarEnIngles(ej.respuesta);
    });

    document.getElementById("btnGrabarVoz").addEventListener("click", iniciarReconocimientoVoz);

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

    if (!SpeechRecognition) {
        estadoVoz.textContent = "⚠️ Tu navegador no soporta micrófono directo. Usa el botón 'Escuchar pronunciación correcta' y repítelo en voz alta.";
        return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    estadoVoz.textContent = "🎧 Escuchando... Pronuncia la respuesta seleccionada en inglés.";
    recognition.start();

    recognition.onresult = (event) => {
        const dicho = event.results[0][0].transcript;
        estadoVoz.innerHTML = `🗣️ Detectado: <strong>"${dicho}"</strong> — ¡Excelente práctica oral!`;
    };

    recognition.onerror = () => {
        estadoVoz.textContent = "No se pudo captar audio. Pulsa 'Escuchar pronunciación correcta' para repasar.";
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
    document.getElementById("traduccionPregunta").textContent = `🇪🇸 ${ej.traduccion || "Selecciona la opción correcta en inglés."}`;

    const cajaFeedback = document.getElementById("cajaFeedback");
    cajaFeedback.classList.add("oculto");
    cajaFeedback.classList.remove("correcto", "incorrecto");

    const contOpciones = document.getElementById("contenedorOpciones");
    const contOralExtra = document.getElementById("contenedorOralExtra");
    const badgeTipo = document.getElementById("tipoEjercicioBadge");

    const tipo = ej.modalidad || "seleccion";
    if (tipo === "oral") {
        badgeTipo.textContent = "🎙️ Entrevista / Diagnóstico (Selección + Audio)";
        contOralExtra.classList.remove("oculto");
    } else if (tipo === "completar") {
        badgeTipo.textContent = "🧩 Completar Espacios (Selección)";
        contOralExtra.classList.add("oculto");
    } else {
        badgeTipo.textContent = "🔘 Opción Múltiple";
        contOralExtra.classList.add("oculto");
    }

    renderizarOpcionesSeleccion(ej, contOpciones);
}

function renderizarOpcionesSeleccion(ej, contenedor) {
    const lista = mezclarArray([...ej.opciones]);
    contenedor.innerHTML = lista.map(op => {
        const textoEn = typeof op === "object" ? op.en : op;
        const textoEs = typeof op === "object" && op.es ? `<span class="op-es">🇪🇸 ${op.es}</span>` : "";
        return `
            <button type="button" class="btn-opcion" data-valor="${textoEn}">
                <span class="op-en">${textoEn}</span>
                ${textoEs}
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
            procesarResultado(esCorrecta);
        });
    });
}

function procesarResultado(esCorrecta) {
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
        ? `¡Excelente! Respuesta correcta: "${ej.respuesta}"`
        : `La respuesta correcta es: "${ej.respuesta}"`;

    document.getElementById("feedbackTraduccionResp").textContent = ej.traduccionRespuesta
        ? `🇪🇸 Traducción: ${ej.traduccionRespuesta}`
        : `🇪🇸 En español: ${ej.traduccion || ""}`;

    document.getElementById("feedbackExplicacion").innerHTML = `<strong>📘 Explicación detallada:</strong> ${ej.explicacion}`;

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
        mensaje = "¡Sobresaliente! Dominas los contenidos y traducciones de este grado con excelencia.";
        icono = "🏆";
    } else if (porcentaje >= 70) {
        mensaje = "¡Muy buen avance! Tienes sólidas bases en inglés, sigue repasando las explicaciones.";
        icono = "🌟";
    } else {
        mensaje = "¡Sigue practicando! Revisa las Reglas de Oro en el panel izquierdo y vuelve a intentarlo.";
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
