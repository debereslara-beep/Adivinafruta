// Datos de los personajes con sus características e imágenes
const personajes = [
    { 
        nombre: "Manzana", 
        caracteristicas: ["es perfumada", "es jugosa", "es de cascara lisa", "es de semillas pequeñas", "es dulce"], 
        imagen: "imagenfruta/manzana.jpeg" 
    },
    { 
        nombre: "Naranja", 
        caracteristicas: ["es perfumada", "es jugosa", "es de cascara gruesa y rugosa", "es de mucha semillas", "es dulce"], 
        imagen: "imagenfruta/naranja.jpeg" 
    },
    { 
        nombre: "Limón", 
        caracteristicas: ["es perfumada", "es jugosa", "es de cascara gruesa y rugosa", "es de mucha semillas", "es acida"], 
        imagen: "imagenfruta/limon.jpeg" 
    },
    { 
       nombre: "Sandia", 
        caracteristicas: ["es perfumada", "es jugosa", "es de cascara gruesa y lisa", "es de mucha semillas", "es dulce"], 
        imagen: "imagenfruta/sandia.jpeg"  
    },
    { 
        nombre: "Frutilla", 
        caracteristicas: ["es perfumada", "es jugosa", "es de cascara fina", "es de mucha semillas", "es dulce"], 
        imagen: "imagenfruta/frutilla.jpeg"  
    },
    {
    	nombre: "Kiwi", 
        caracteristicas: ["es perfumada", "es jugosa", "es de cascara fina y rugosa", "es de mucha semillas", "es dulce"], 
        imagen: "imagenfruta/kiwi.jpeg" 
    },
    {
    	nombre: "Uva", 
        caracteristicas: ["es perfumada", "es jugosa", "es de cascara fina", "es de mucha semillas", "es dulce", "es pequeña"], 
        imagen: "imagenfruta/uva.jpeg"
    },
    {
    	nombre: "Banana", 
        caracteristicas: ["no es perfumada", "no es jugosa", "es de cascara gruesa y lisa", "es dulce"], 
        imagen: "imagenfruta/banana.jpeg" 
    },
];

// Variables del juego
let personajeSecreto;
let puntos = 100;
let preguntasDisponibles = [];
let preguntasHechas = [];

// Inicia el juego cuando se carga la página
window.onload = iniciarJuego;

function iniciarJuego() {
    personajeSecreto = personajes[Math.floor(Math.random() * personajes.length)];
    puntos = 100;
    generarListaPreguntas();
    cargarTablero();
    actualizarPuntos();
    actualizarInterfazPreguntas();
    
    // Limpiar mensaje anterior
    document.getElementById('mensaje').textContent = '';
}

function generarListaPreguntas() {
    // Obtener todas las características únicas
    const todasCaracteristicas = new Set();
    personajes.forEach(personaje => {
        personaje.caracteristicas.forEach(c => todasCaracteristicas.add(c));
    });
    
    preguntasDisponibles = Array.from(todasCaracteristicas);
    preguntasHechas = [];
}

function actualizarInterfazPreguntas() {
    const container = document.getElementById('preguntas-container');
    container.innerHTML = '<h3>Preguntas disponibles:</h3>';
    
    // Ordenar preguntas alfabéticamente
    preguntasDisponibles.sort().forEach(caracteristica => {
        const usada = preguntasHechas.includes(caracteristica);
        const div = document.createElement('div');
        div.className = 'pregunta-item';
        div.innerHTML = `
            <button 
                onclick="hacerPregunta('${caracteristica}')" 
                ${usada ? 'disabled class="pregunta-usada"' : ''}
            >
                ¿Tu fruta ${caracteristica}?
            </button>
            ${usada ? '<span class="respuesta">✓</span>' : ''}
        `;
        container.appendChild(div);
    });
    
    // Añadir botón de adivinar
    const divAdivinar = document.createElement('div');
    divAdivinar.className = 'pregunta-item';
    divAdivinar.innerHTML = `
        <button onclick="adivinarPrompt()" class="adivinar-btn">
            ¡Adivinar fruta!
        </button>
    `;
    container.appendChild(divAdivinar);
}

function hacerPregunta(caracteristica) {
    if (preguntasHechas.includes(caracteristica)) return;
    
    const cumple = personajeSecreto.caracteristicas.includes(caracteristica);
    document.getElementById('mensaje').textContent = `Respuesta: ${cumple ? '✅ Sí' : '❌ No'}`;
    
    puntos -= 5;
    preguntasHechas.push(caracteristica);
    actualizarPuntos();
    filtrarCartas(caracteristica, cumple);
    actualizarInterfazPreguntas();
}

function cargarTablero() {
    const tablero = document.getElementById("tablero");
    tablero.innerHTML = "";
    
    personajes.forEach(personaje => {
        const carta = document.createElement("div");
        carta.className = "carta";
        carta.innerHTML = `
            <div class="carta-inner">
                <div class="carta-front">
                    <img src="${personaje.imagen}" alt="${personaje.nombre}">
                    <p>${personaje.nombre}</p>
                </div>
                <div class="carta-back">
                    <p>Descartado</p>
                </div>
            </div>
        `;
        carta.addEventListener("click", () => adivinar(personaje.nombre));
        tablero.appendChild(carta);
    });
}

function filtrarCartas(caracteristica, cumple) {
    const cartas = document.querySelectorAll(".carta");
    cartas.forEach((carta, index) => {
        const personaje = personajes[index];
        const tieneCaracter = personaje.caracteristicas.includes(caracteristica);
        
        if ((cumple && !tieneCaracter) || (!cumple && tieneCaracter)) {
            carta.classList.add("descartada");
        }
    });
}

function adivinar(nombre) {
    if (nombre === personajeSecreto.nombre) {
        alert(`¡Correcto! Era ${nombre}. Puntos finales: ${puntos}`);
        iniciarJuego(); // Reiniciar juego
    } else {
        alert("Incorrecto. Sigue intentando.");
        puntos -= 10;
        actualizarPuntos();
        
        if (puntos <= 0) {
            alert(`¡Perdiste! La fruta era ${personajeSecreto.nombre}`);
            iniciarJuego();
        }
    }
}

function adivinarPrompt() {
    const respuesta = prompt("¿Qué fruta crees que es? (Escribe el nombre exacto)");
    if (respuesta) {
        const personaje = personajes.find(p => p.nombre.toLowerCase() === respuesta.toLowerCase());
        if (personaje) {
            adivinar(personaje.nombre);
        } else {
            alert("¡Esa fruta no es valida! Opciones: " + 
                 personajes.map(p => p.nombre).join(", "));
        }
    }
}

function actualizarPuntos() {
    document.getElementById("puntos").textContent = puntos;
    
    // Cambiar color si puntos son bajos
    const puntosElement = document.getElementById("puntos");
    puntosElement.style.color = puntos < 30 ? 'red' : 'inherit';
}