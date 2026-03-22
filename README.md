# 🥁 **Drum Kit Web**

Este proyecto es un **Drum Kit interactivo** desarrollado con tecnologías web (HTML, CSS y JavaScript), que permite reproducir sonidos de batería utilizando tanto el **teclado** como el **mouse o dispositivos táctiles**.

La aplicación simula un set de batería digital mediante múltiples pads visuales. Cada uno está vinculado a un sonido específico, permitiendo al usuario crear ritmos en tiempo real de forma intuitiva y dinámica directamente desde el navegador.

Uno de los objetivos principales del proyecto fue lograr una experiencia fluida y consistente entre distintos tipos de interacción. Para ello, se centralizó la lógica en funciones reutilizables que responden tanto a eventos de teclado como de clic/tap, evitando duplicación de código y facilitando el mantenimiento.

Además, se implementaron mejoras de experiencia de usuario (UX) importantes:

* Prevención de selección accidental de texto durante el uso intensivo
* Eliminación del menú contextual en dispositivos móviles
* Respuesta rápida y sin interrupciones
* Feedback visual al interactuar con cada pad

Durante el desarrollo, se realizaron ajustes estructurales clave en el HTML y CSS para mejorar la interacción. En particular, se introdujo un `div` interno con `position: absolute` dentro de cada pad, lo que permitió capturar correctamente los eventos de clic sin interferencias de elementos como `<span>` o `<kbd>`. También se ajustaron estilos para evitar que este elemento absoluto afecte a sus contenedores hermanos.

---
## **Presentación (PCs/Portátiles)**
<img width="1920" height="913" alt="image" src="https://github.com/user-attachments/assets/3409c87f-6d54-4bb4-b707-3f175e3b4460" />


## **Presentación (Tabletas)**
<img width="1025" height="1475" alt="image" src="https://github.com/user-attachments/assets/6b464d7e-6d63-4a68-8f8d-1f6fc3e79a09" />


## **Presentación (Celulares)**
<img width="517" height="1057" alt="image" src="https://github.com/user-attachments/assets/ab04c494-323a-4dae-85de-6f177b78e1b1" />


---

## 🚀 **Features**

* 🎹 Soporte para **teclado y mouse/touch**
* 🔊 Reproducción de múltiples sonidos de batería
* ⚡ Respuesta inmediata (interacción fluida)
* 🎯 Sistema centralizado de eventos (mejor arquitectura)
* 🧠 Prevención de selección de texto accidental
* 📱 Optimización para dispositivos móviles
* 🚫 Bloqueo de menú contextual en pads
* ✨ Feedback visual al presionar teclas o hacer clic

---

## 🌿 **Ramas del proyecto**

El desarrollo se organizó en distintas ramas para separar responsabilidades:

* `feature/page`
  → Estructura inicial del HTML y layout base del Drum Kit

* `feature/style`
  → Estilización completa del proyecto, diseño visual y ajustes de UX

* `feature/script`
  → Implementación de la lógica en JavaScript
  → Incluye mejoras estructurales como:

  * Uso de un `div` interno con `position: absolute` para mejorar la detección de clics
  * Corrección de problemas donde elementos internos (`span`, `kbd`) interferían con la interacción
  * Ajustes en CSS para evitar conflictos con elementos hermanos

---

## 📁 **Estructura del proyecto**

```
├── 📁 public
│   ├── 📁 html
│   │   └── 🌐 index.html
│   ├── 📁 js
│   │   └── 📄 script.js
│   ├── 📁 resources
│   │   ├── 📁 images
│   │   │   └── 🖼️ background.webp
│   │   └── 📁 sounds
│   │       ├── 🎵 boom.wav
│   │       ├── 🎵 clap.wav
│   │       ├── 🎵 hihat.wav
│   │       ├── 🎵 kick.wav
│   │       ├── 🎵 openhat.wav
│   │       ├── 🎵 ride.wav
│   │       ├── 🎵 snare.wav
│   │       ├── 🎵 tink.wav
│   │       └── 🎵 tom.wav
│   └── 📁 styles
│       └── 🎨 style.css
└── 📝 README.md
```

---

## 🎯 **Objetivo del proyecto**

Este Drum Kit no solo es una herramienta interactiva, sino también un ejercicio práctico para reforzar conceptos clave de desarrollo frontend:

* Manejo de eventos en JavaScript
* Manipulación del DOM
* Arquitectura de código reutilizable
* Diseño responsivo
* Mejora de experiencia de usuario (UX)

---

## 🧪 **Uso**

1. Abre el proyecto en tu navegador
2. Presiona las teclas asignadas o haz clic en los pads
3. Combina sonidos y crea tus propios ritmos

---

## 📌 **Notas**

El proyecto fue diseñado teniendo en cuenta tanto el rendimiento como la usabilidad, buscando simular una experiencia lo más cercana posible a un instrumento real dentro de las limitaciones del navegador.

---

## 📄 **Licencia**

Este proyecto es de uso libre para fines educativos y personales.
