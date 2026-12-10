# Futbolle

Juego web para adivinar un jugador de fútbol secreto en 8 intentos, usando las pistas que deja cada intento.

Proyecto Final Individual de **Desarrollo y Arquitecturas Web 2026**, Universidad Abierta Interamericana (UAI).

**Jugar:** https://francorossetti871.github.io/futbolle

## Cómo se juega

1. Ingresá tu nombre (mínimo 3 letras).
2. El juego elige un jugador secreto al azar.
3. Escribí el nombre de un jugador y elegilo de la lista de sugerencias, o escribilo completo y apretá Enter.
4. Cada intento agrega una fila al tablero con pistas sobre el jugador secreto:

| Atributo | Pista |
| --- | --- |
| Nacionalidad, Club y Posición | 🟩 verde si coincide, 🟥 rojo si no |
| Edad, Overall y Altura | 🟩 verde si coincide; si no, una flecha ↑ si el secreto tiene un valor mayor o ↓ si tiene un valor menor |

Ganás si adivinás el jugador dentro de los 8 intentos. Si se terminan los intentos, perdés y se revela el jugador secreto.

## Funcionalidades

- Jugador secreto aleatorio obtenido de la API en cada partida.
- Buscador con autocompletado generado con JavaScript, con espera antes de consultar (debounce) para no saturar el servidor.
- Búsqueda que funciona aunque no se escriban las tildes (por ejemplo, `gomez` encuentra "Gómez").
- Tablero de intentos generado dinámicamente, con colores y flechas por atributo.
- Validaciones: no se aceptan intentos vacíos, repetidos ni con nombres que no existen.
- Contador de intentos restantes y temporizador que arranca con el primer intento.
- Mensajes de victoria y derrota en modales (sin `alert`).
- Botón para reiniciar la partida sin recargar la página.
- Manejo de errores de red con modales, sin romper el juego.
- Página de contacto con validación en JavaScript que abre el programa de correo del sistema (`mailto:`).
- Diseño responsive con Flexbox.
- Modo oscuro y claro: se recuerda la elección entre visitas y, la primera vez, se usa la preferencia del sistema.
- Sonidos generados con la Web Audio API (sin archivos de audio): un tono por cada atributo acertado, una melodía al ganar y otra al perder. Se pueden silenciar y la elección se recuerda.
- Historial de partidas guardado en `localStorage` (jugador, dificultad, resultado, intentos, fecha y hora, duración y puntaje), en un modal que se puede ordenar por fecha o por cantidad de intentos.
- Selector de dificultad (se recuerda la elección; cambiarla empieza una partida nueva):

| Dificultad | Pistas |
| --- | --- |
| Fácil | Foto del jugador secreto desenfocada, que se aclara con cada intento fallido |
| Medio | Cada intento fallido revela una característica del secreto: altura, edad, overall, posición y nacionalidad |
| Difícil | Sin pistas extra y sin la columna Club en el tablero |

- Sistema de puntaje al ganar: **puntos base** según la dificultad (Fácil 60, Medio 80, Difícil 100) **− 10 por cada intento después del primero + bonus por tiempo** (+20 si se ganó en menos de 60 segundos, +10 si fue en menos de 120). El puntaje mínimo de una partida ganada es 10; al perder es 0. Se muestra en el mensaje final y en el historial.

> **Nota sobre las fotos:** las imágenes que devuelve la API están alojadas en `cdn.sofifa.net`, que en algunas redes las bloquea ("Sorry, you have been blocked" de Cloudflare). En ese caso el modo Fácil no muestra la foto y el juego sigue funcionando normalmente.

## Tecnologías

- HTML5
- CSS3 (solo Flexbox)
- JavaScript ES5 (`'use strict'`, sin sintaxis de ES6)
- API de jugadores provista por la cátedra, consumida con `fetch`

## Estructura del proyecto

```
futbolle/
├── index.html            Página del juego
├── contacto.html         Página de contacto
├── css/
│   ├── reset.css         Normalización de estilos entre navegadores
│   └── estilos.css       Estilos del sitio
├── img/
│   └── silueta.svg       Imagen inicial de la foto del modo Fácil
└── js/
    ├── modales.js        Modal de mensajes reutilizable (reemplaza a alert)
    ├── inicio.js         Modal de inicio que pide el nombre del jugador
    ├── tema.js           Modo oscuro y claro
    ├── api.js            Comunicación con la API
    ├── autocompletado.js Lista de sugerencias del buscador
    ├── tablero.js        Filas y celdas del tablero de intentos
    ├── temporizador.js   Reloj de la partida
    ├── sonido.js         Sonidos del juego con Web Audio API
    ├── dificultad.js     Selector de dificultad y pistas de cada modo
    ├── puntaje.js        Cálculo del puntaje
    ├── historial.js      Historial de partidas en localStorage
    ├── juego.js          Lógica del juego (comparación, intentos, victoria y derrota)
    ├── eventos.js        Manejadores de eventos e inicio de la aplicación
    └── contacto.js       Validación y envío del formulario de contacto
```

## API

| Método | Endpoint | Uso |
| --- | --- | --- |
| GET | `/api/players/random` | Obtener el jugador secreto |
| GET | `/api/players/search?q=texto&limit=8` | Sugerencias del buscador |

URL base: `https://futbolle-daw-uai-2026.onrender.com`

El servidor está alojado en Render y puede tardar hasta un minuto en responder la primera vez, mientras se activa.

## Ejecutar localmente

No requiere instalación. Descargá o cloná el repositorio y abrí `index.html` en el navegador. Se necesita conexión a internet para consultar la API.

```
git clone https://github.com/FrancoRossetti871/futbolle.git
```

## Autor

Franco Rossetti
