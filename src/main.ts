// ========== TIPOS DE DATOS ==========
/** Opciones disponibles en el juego (versión extendida de Piedra, Papel, Tijera) */
type Choice = 'piedra' | 'papel' | 'tijera' | 'lagarto' | 'spock';

/** Posibles resultados de una partida */
type GameResult = 'win' | 'lose' | 'tie';

/** Mapeo de teclas del teclado a acciones del juego */
type KeyMap = Record<string, Choice | 'reset'>;

/** Reglas del juego: qué opciones vence cada elección */
type GameRules = {
    [key in Choice]: Choice[];
};

/** Emojis asociados a cada opción del juego */
type ChoiceEmojis = {
    [key in Choice]: string;
};

// ========== CLASE PRINCIPAL ==========
/**
 * Clase principal que maneja toda la lógica del juego
 * Piedra, Papel, Tijera, Lagarto, Spock con estilo retro
 */
class RetroRPSLSGame {
    // ========== PROPIEDADES PRIVADAS ==========
    
    /** Array con todas las opciones disponibles del juego */
    private choices: Choice[];
    
    /** Puntuación actual del jugador */
    private playerScore: number;
    
    /** Puntuación actual de la CPU */
    private cpuScore: number;
    
    /** Objeto que define qué opciones vence cada elección */
    private gameRules: GameRules;
    
    /** Mapeo de cada opción a su emoji correspondiente */
    private choiceEmojis: ChoiceEmojis;

    // ========== CONSTRUCTOR ==========
    /**
     * Inicializa el juego con configuración por defecto
     * Configura las reglas, emojis y arranca el juego
     */
    constructor() {
        // Inicializar array de opciones
        this.choices = ['piedra', 'papel', 'tijera', 'lagarto', 'spock'];
        
        // Inicializar puntuaciones en cero
        this.playerScore = 0;
        this.cpuScore = 0;
        
        // Configurar reglas del juego (cada opción vence a 2 otras)
        this.gameRules = {
            'tijera': ['papel', 'lagarto'],    // Tijera corta papel y decapita lagarto
            'papel': ['piedra', 'spock'],      // Papel cubre piedra y refuta Spock
            'piedra': ['lagarto', 'tijera'],   // Piedra aplasta lagarto y rompe tijera
            'lagarto': ['spock', 'papel'],     // Lagarto envenena Spock y come papel
            'spock': ['tijera', 'piedra']      // Spock rompe tijera y vaporiza piedra
        };
        
        // Asignar emojis a cada opción
        this.choiceEmojis = {
            'piedra': '🪨',
            'papel': '📄',
            'tijera': '✂️',
            'lagarto': '🦎',
            'spock': '🖖'
        };
        
        // Inicializar el juego
        this.init();
    }

    // ========== MÉTODOS DE INICIALIZACIÓN ==========
    
    /**
     * Inicializa el juego: configura eventos, actualiza interfaz y reproduce sonido inicial
     */
    private init(): void {
        this.bindEvents();      // Configurar event listeners
        this.updateDisplay();   // Actualizar puntuaciones en pantalla
        this.playStartSound();  // Reproducir sonido de inicio
    }

    /**
     * Configura todos los event listeners del juego
     * Maneja clics en botones, teclas del teclado y botón de reset
     */
    private bindEvents(): void {
        // Event listeners para botones de elección
        document.querySelectorAll('.game-button').forEach((button: Element) => {
            button.addEventListener('click', (e: Event) => {
                const target = e.currentTarget as HTMLElement;
                const choice = target.dataset.choice;
                // Validar que la opción sea válida antes de jugar
                if (choice && this.isValidChoice(choice)) {
                    this.playGame(choice);
                }
            });
        });

        // Event listener para botón de reset
        const resetButton = document.getElementById('resetGame');
        if (resetButton) {
            resetButton.addEventListener('click', () => {
                this.resetGame();
            });
        }

        // Event listener para teclas del teclado
        document.addEventListener('keydown', (e: KeyboardEvent) => {
            // Mapeo de teclas: 1-5 para opciones, 'r' para reset
            const keyMap: KeyMap = {
                '1': 'piedra',
                '2': 'papel',
                '3': 'tijera',
                '4': 'lagarto',
                '5': 'spock',
                'r': 'reset'
            };

            const mappedKey = keyMap[e.key.toLowerCase()];
            if (mappedKey) {
                if (mappedKey === 'reset') {
                    this.resetGame();
                } else {
                    this.playGame(mappedKey);
                }
            }
        });
    }

    // ========== MÉTODOS DE VALIDACIÓN ==========
    
    /**
     * Type guard que verifica si un string es una opción válida del juego
     * @param value - String a validar
     * @returns true si el valor es una Choice válida
     */
    private isValidChoice(value: string): value is Choice {
        return this.choices.includes(value as Choice);
    }

    // ========== MÉTODOS DE LÓGICA DEL JUEGO ==========
    
    /**
     * Genera una elección aleatoria para la CPU
     * @returns Una opción aleatoria del array de choices
     */
    private getRandomChoice(): Choice {
        const randomIndex = Math.floor(Math.random() * this.choices.length);
        return this.choices[randomIndex]!; // Non-null assertion: índice siempre válido
    }

    /**
     * Método principal que ejecuta una ronda del juego
     * @param playerChoice - Opción elegida por el jugador
     */
    private playGame(playerChoice: Choice): void {
        // Generar elección aleatoria de la CPU
        const cpuChoice: Choice = this.getRandomChoice();
        
        // Mostrar inmediatamente la elección del jugador
        this.updatePlayerChoiceDisplay(playerChoice);
        this.playSelectSound();

        // Iniciar animación de "pensamiento" de la CPU
        this.showThinking(cpuChoice, () => {
            // Callback ejecutado después de la animación
            const result: GameResult = this.determineWinner(playerChoice, cpuChoice);
            this.updateScore(result);
            this.displayResult(result, playerChoice, cpuChoice);
            this.updateDisplay();
            this.playResultSound(result);
        });
    }

    /**
     * Actualiza solo la visualización de la elección del jugador
     * @param playerChoice - Opción elegida por el jugador
     */
    private updatePlayerChoiceDisplay(playerChoice: Choice): void {
        const playerChoiceElement = document.getElementById('playerChoice');
        if (playerChoiceElement) {
            playerChoiceElement.textContent = this.choiceEmojis[playerChoice];
        }
    }

    /**
     * Muestra animación de "pensamiento" de la CPU antes de revelar su elección
     * @param cpuChoice - Elección real de la CPU (se muestra al final)
     * @param callback - Función a ejecutar después de la animación
     */
    private showThinking(cpuChoice: Choice, callback: () => void): void {
        const cpuChoiceElement = document.getElementById('cpuChoice');
        const messageElement = document.getElementById('gameMessage');
        
        if (!cpuChoiceElement || !messageElement) return;
        
        // Mostrar mensaje de "CPU PENSANDO..." con efecto parpadeante
        messageElement.textContent = 'CPU PENSANDO...';
        messageElement.className = 'message-display blink';
        
        let thinkingCounter = 0;
        // Animación que cicla por todas las opciones cada 100ms
        const thinkingAnimation = setInterval(() => {
            if (cpuChoiceElement) {
                const currentChoice = this.choices[thinkingCounter % 5]!;
                cpuChoiceElement.textContent = this.choiceEmojis[currentChoice];
            }
            thinkingCounter++;
        }, 100);

        // Después de 1.5 segundos, detener animación y mostrar resultado
        setTimeout(() => {
            clearInterval(thinkingAnimation);
            if (messageElement) {
                messageElement.className = 'message-display';
            }
            // Mostrar la elección real de la CPU
            if (cpuChoiceElement) {
                cpuChoiceElement.textContent = this.choiceEmojis[cpuChoice];
            }
            callback();
        }, 1500);
    }

    /**
     * Actualiza la visualización de ambas elecciones (jugador y CPU)
     * @param playerChoice - Elección del jugador
     * @param cpuChoice - Elección de la CPU
     */
    private updateChoiceDisplay(playerChoice: Choice, cpuChoice: Choice): void {
        const playerChoiceElement = document.getElementById('playerChoice');
        const cpuChoiceElement = document.getElementById('cpuChoice');
        
        if (playerChoiceElement) {
            playerChoiceElement.textContent = this.choiceEmojis[playerChoice];
        }
        if (cpuChoiceElement) {
            cpuChoiceElement.textContent = this.choiceEmojis[cpuChoice];
        }
    }

    /**
     * Determina el ganador comparando las elecciones del jugador y la CPU
     * @param playerChoice - Elección del jugador
     * @param cpuChoice - Elección de la CPU
     * @returns Resultado del juego: 'win', 'lose', o 'tie'
     */
    private determineWinner(playerChoice: Choice, cpuChoice: Choice): GameResult {
        // Empate: ambas elecciones iguales
        if (playerChoice === cpuChoice) {
            return 'tie';
        }
        
        // Victoria: la elección del jugador vence a la de la CPU
        if (this.gameRules[playerChoice].includes(cpuChoice)) {
            return 'win';
        } else {
            return 'lose';
        }
    }

    /**
     * Actualiza las puntuaciones según el resultado del juego
     * @param result - Resultado de la ronda actual
     */
    private updateScore(result: GameResult): void {
        if (result === 'win') {
            this.playerScore++;
        } else if (result === 'lose') {
            this.cpuScore++;
        }
        // No se actualiza puntuación en caso de empate
    }

    // ========== MÉTODOS DE INTERFAZ DE USUARIO ==========
    
    /**
     * Muestra el resultado del juego en pantalla con mensaje y estilo apropiado
     * @param result - Resultado del juego
     * @param playerChoice - Elección del jugador
     * @param cpuChoice - Elección de la CPU
     */
    private displayResult(result: GameResult, playerChoice: Choice, cpuChoice: Choice): void {
        const messageElement = document.getElementById('gameMessage');
        if (!messageElement) return;

        let message = '';
        let className = 'message-display ';

        // Generar mensaje específico según el resultado
        switch (result) {
            case 'win':
                message = `¡GANASTE! ${playerChoice.toUpperCase()} vence a ${cpuChoice.toUpperCase()}`;
                className += 'win';
                break;
            case 'lose':
                message = `¡PERDISTE! ${cpuChoice.toUpperCase()} vence a ${playerChoice.toUpperCase()}`;
                className += 'lose';
                break;
            case 'tie':
                message = `¡EMPATE! Ambos eligieron ${playerChoice.toUpperCase()}`;
                className += 'tie';
                break;
        }

        messageElement.textContent = message;
        messageElement.className = className;
    }

    /**
     * Actualiza la visualización de las puntuaciones en pantalla
     * Formatea los números con ceros a la izquierda (ej: 01, 02, etc.)
     */
    private updateDisplay(): void {
        const playerScoreElement = document.getElementById('playerScore');
        const cpuScoreElement = document.getElementById('cpuScore');
        
        if (playerScoreElement) {
            playerScoreElement.textContent = this.playerScore.toString().padStart(2, '0');
        }
        if (cpuScoreElement) {
            cpuScoreElement.textContent = this.cpuScore.toString().padStart(2, '0');
        }
    }

    /**
     * Reinicia el juego: resetea puntuaciones y estado de la interfaz
     */
    private resetGame(): void {
        // Resetear puntuaciones
        this.playerScore = 0;
        this.cpuScore = 0;
        
        // Obtener elementos de la interfaz
        const playerChoiceElement = document.getElementById('playerChoice');
        const cpuChoiceElement = document.getElementById('cpuChoice');
        const messageElement = document.getElementById('gameMessage');
        
        // Resetear visualización a estado inicial
        if (playerChoiceElement) playerChoiceElement.textContent = '?';
        if (cpuChoiceElement) cpuChoiceElement.textContent = '?';
        if (messageElement) {
            messageElement.textContent = '¡PRESIONA UN BOTÓN!';
            messageElement.className = 'message-display';
        }
        
        // Actualizar puntuaciones en pantalla y reproducir sonido
        this.updateDisplay();
        this.playStartSound();
    }

    // ========== MÉTODOS DE AUDIO ==========
    
    /**
     * Reproduce secuencia de sonidos de inicio del juego
     * Tres tonos ascendentes para crear ambiente retro
     */
    private playStartSound(): void {
        this.playBeep(440, 200);                            // La (440 Hz)
        setTimeout(() => this.playBeep(550, 200), 200);     // Do# (550 Hz)
        setTimeout(() => this.playBeep(660, 300), 400);     // Mi (660 Hz)
    }

    /**
     * Reproduce sonido de selección (cuando el jugador elige una opción)
     * Tono alto y corto para feedback inmediato
     */
    private playSelectSound(): void {
        this.playBeep(800, 100);
    }

    /**
     * Reproduce secuencias de sonidos según el resultado del juego
     * @param result - Resultado del juego para determinar qué sonido reproducir
     */
    private playResultSound(result: GameResult): void {
        switch (result) {
            case 'win':
                // Secuencia ascendente alegre para victoria
                this.playBeep(660, 200);
                setTimeout(() => this.playBeep(880, 200), 200);
                setTimeout(() => this.playBeep(1100, 400), 400);
                break;
            case 'lose':
                // Secuencia descendente triste para derrota
                this.playBeep(300, 200);
                setTimeout(() => this.playBeep(250, 200), 200);
                setTimeout(() => this.playBeep(200, 400), 400);
                break;
            case 'tie':
                // Tono neutro para empate
                this.playBeep(500, 300);
                break;
        }
    }

    /**
     * Genera y reproduce un tono usando Web Audio API
     * @param frequency - Frecuencia del tono en Hz
     * @param duration - Duración del tono en milisegundos
     */
    private playBeep(frequency: number, duration: number): void {
        try {
            // Compatibilidad con diferentes navegadores
            const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
            const audioContext = new AudioContextClass();
            
            // Crear oscillador (generador de onda) y nodo de ganancia (volumen)
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            // Conectar oscillador -> ganancia -> salida
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            // Configurar oscillador: frecuencia y tipo de onda
            oscillator.frequency.value = frequency;
            oscillator.type = 'square';  // Onda cuadrada para sonido retro

            // Configurar volumen con fade out suave
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration / 1000);

            // Iniciar y detener oscillador
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + duration / 1000);
        } catch (e) {
            // Fallback silencioso si Web Audio API no está disponible
            // No mostrar error para mantener la experiencia fluida
        }
    }
}

// ========== INICIALIZACIÓN ==========
/**
 * Inicializar el juego cuando el DOM esté completamente cargado
 * Garantiza que todos los elementos HTML estén disponibles
 */
document.addEventListener('DOMContentLoaded', () => {
    new RetroRPSLSGame();
});