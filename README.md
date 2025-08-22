# 🎮 Retro Rock Paper Scissors Lizard Spock

Un juego clásico con estilo retro de **Piedra, Papel, Tijera, Lagarto, Spock** inspirado en The Big Bang Theory. Desarrollado en TypeScript con efectos de sonido y animaciones nostálgicas.

![Game Preview](https://img.shields.io/badge/Game-Ready%20to%20Play-brightgreen) ![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?logo=typescript&logoColor=white) ![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)

<div align="center">
  <img width="532" height="738" alt="image" src="https://github.com/user-attachments/assets/1fda7473-5add-4744-b3f6-eb2bb84e06dd" />
</div>
## 🕹️ Cómo Jugar

### Opciones Disponibles:
- 🪨 **Piedra** - Aplasta Lagarto y rompe Tijera
- 📄 **Papel** - Cubre Piedra y refuta Spock  
- ✂️ **Tijera** - Corta Papel y decapita Lagarto
- 🦎 **Lagarto** - Envenena Spock y come Papel
- 🖖 **Spock** - Rompe Tijera y vaporiza Piedra

### Controles:
- **Mouse**: Haz clic en los botones de elección
- **Teclado**: 
  - `1` - Piedra
  - `2` - Papel  
  - `3` - Tijera
  - `4` - Lagarto
  - `5` - Spock
  - `R` - Reiniciar juego

## 🎲 Reglas del Juego

Cada opción vence a exactamente **2 opciones**:

| Opción | Vence a |
|--------|---------|
| 🪨 Piedra | Lagarto, Tijera |
| 📄 Papel | Piedra, Spock |
| ✂️ Tijera | Papel, Lagarto |
| 🦎 Lagarto | Spock, Papel |
| 🖖 Spock | Tijera, Piedra |

## 🚀 Instalación y Uso

### Configuración del Entorno
```bash
# Instalar dependencias (si las hay)
npm install

# Instalar TypeScript globalmente (si no lo tienes)
npm install -g typescript
```

### Desarrollo
```bash
# Compilar TypeScript en modo watch (recompilación automática)
tsc main.ts --watch

# O usar la configuración del proyecto
tsc --watch
```

### Jugar
1. Ejecuta la compilación en modo watch (comando anterior)
2. Abre `public/html/index.html` en tu navegador
3. ¡Empieza a jugar!

> **Nota**: Los archivos JavaScript compilados no están incluidos en el repositorio. Debes compilar el TypeScript localmente para generar los archivos JS necesarios.

## 📁 Estructura del Proyecto

```
basic-game/
│
├── README.md                 # Este archivo
├── package.json              # Configuración del proyecto
├── package-lock.json         # Lock de dependencias
├── tsconfig.json             # Configuración de TypeScript
├── public/                   # Archivos estáticos
│   ├── html/
│   │   └── index.html        # Interfaz principal del juego
│   └── css/
│       └── styles.css        # Estilos retro y animaciones
└── src/
    └── main.ts               # Código fuente en TypeScript
```

> **Archivos generados** (no incluidos en el repo):
> - `src/main.js` - Código JavaScript compilado
> - `src/main.js.map` - Source maps para debugging

## 🎨 Características

### ✨ Efectos Visuales
- **Diseño retro** con colores neón y fuentes pixeladas
- **Animaciones suaves** para transiciones
- **Efecto "pensando"** de la CPU con animación de opciones
- **Feedback visual** diferenciado para ganar/perder/empatar

### 🔊 Efectos de Sonido
- **Sonidos de inicio** con secuencia musical
- **Feedback auditivo** para selecciones
- **Melodías específicas** para victoria/derrota/empate
- **Tecnología Web Audio API** para sonidos retro

### 🎯 Funcionalidades
- **Puntuación persistente** durante la sesión
- **Validación de entrada** robusta
- **Compatibilidad total** con mouse y teclado
- **Responsive design** para diferentes pantallas

## 🛠️ Tecnologías Utilizadas

- **TypeScript**: Lógica del juego con tipado fuerte
- **HTML5**: Estructura semántica (en `public/html/`)
- **CSS3**: Animaciones y efectos visuales (en `public/css/`)
- **Web Audio API**: Generación de sonidos retro
- **Vanilla JavaScript**: Sin dependencias externas
- **npm**: Gestión de paquetes y scripts

## 🎵 Sistema de Audio

El juego incluye un sistema completo de efectos de sonido:

- **Tonos de inicio**: Secuencia La-Do#-Mi para bienvenida
- **Selección**: Tono agudo de 800Hz para feedback inmediato  
- **Victoria**: Secuencia ascendente alegre
- **Derrota**: Secuencia descendente melancólica
- **Empate**: Tono neutro de 500Hz

## 🔧 Configuración de Desarrollo

### Requisitos
- Node.js y npm instalados
- TypeScript compiler
- Navegador moderno con soporte para ES6+

### Setup Inicial
```bash
# Clonar repositorio
git clone <tu-repositorio>
cd basic-game

# Instalar dependencias (si las hay)
npm install

# Instalar TypeScript globalmente
npm install -g typescript
```

### Compilación
```bash
# Compilar usando configuración del proyecto
tsc

# Modo desarrollo con watch (recomendado)
tsc --watch

# Compilar archivo específico
tsc src/main.ts --outDir dist

# Verificar configuración
tsc --showConfig
```
