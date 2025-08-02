import { AudioManager, SoundData, SoundType } from './types.js';

export class AudioController {
    private manager: AudioManager;
    private sounds: Map<SoundType, SoundData>;

    constructor() {
        this.manager = {
            currentAudio: null,
            currentSound: null,
            isPaused: false,
            volume: 0.5
        };

        // Инициализация звуков
        this.sounds = new Map([
            ['rain', {
                name: 'Дождь',
                url: './sounds/rain.mp3',
                backgroundClass: 'rain-bg'
            }],
            ['summer', {
                name: 'Лето',
                url: './sounds/summer.mp3',
                backgroundClass: 'summer-bg'
            }],
            ['winter', {
                name: 'Зима',
                url: './sounds/winter.mp3',
                backgroundClass: 'winter-bg'
            }]
        ]);
    }


    public playSound(soundType: SoundType): void {
        const soundData = this.sounds.get(soundType);
        if (!soundData) return;

       
        if (this.manager.currentSound === soundType) {
            if (this.manager.isPaused) {
                this.resume();
            } else {
                this.pause();
            }
            return;
        }
        this.stopCurrentSound();
        const audio = new Audio(soundData.url);
        audio.loop = true;
        audio.volume = this.manager.volume
        this.setupAudioEventListeners(audio, soundData)
        this.manager.currentAudio = audio;
        this.manager.currentSound = soundType;
        this.manager.isPaused = false;
        this.setBackground(soundData.backgroundClass);
        this.updateButtonState(soundType, 'active');
    }

    
    public pause(): void {
        if (this.manager.currentAudio && !this.manager.isPaused) {
            this.manager.currentAudio.pause();
            this.manager.isPaused = true;
            this.updateStatus('Воспроизведение приостановлено');
            this.updateButtonState(this.manager.currentSound as SoundType, 'paused');
        }
    }

   
    public resume(): void {
        if (this.manager.currentAudio && this.manager.isPaused) {
            this.manager.currentAudio.play().catch(error => {
                console.error('Ошибка возобновления:', error);
            });
            this.manager.isPaused = false;
            const soundData = this.sounds.get(this.manager.currentSound as SoundType);
            this.updateStatus(`Сейчас играет: ${soundData?.name || ''}`);
            this.updateButtonState(this.manager.currentSound as SoundType, 'active');
        }
    }

  
    public stopCurrentSound(): void {
        if (this.manager.currentAudio) {
          
            this.manager.currentAudio.pause();
            this.manager.currentAudio.currentTime = 0;
            this.manager.currentAudio.src = '';
            this.manager.currentAudio.load();
            this.manager.currentAudio = null;
        }
        
        if (this.manager.currentSound) {
            this.updateButtonState(this.manager.currentSound as SoundType, 'inactive');
            this.manager.currentSound = null;
        }
        
        this.manager.isPaused = false;
        this.updateStatus('Выберите звук природы');
        this.setBackground('');
    }


    public setVolume(volume: number): void {
        this.manager.volume = volume;
        if (this.manager.currentAudio) {
            this.manager.currentAudio.volume = volume;
        }
    }
    public getVolume(): number {
        return this.manager.volume;
    }

  
    public getCurrentSound(): string | null {
        return this.manager.currentSound;
    }

    
    public isPaused(): boolean {
        return this.manager.isPaused;
    }

    private setupAudioEventListeners(audio: HTMLAudioElement, soundData: SoundData): void {
        audio.addEventListener('canplaythrough', () => {
            audio.play().catch(error => {
                console.error('Ошибка воспроизведения:', error);
            });
        });

        audio.addEventListener('error', (error) => {
            if (audio.error && audio.error.code !== 0) {
                console.error('Ошибка загрузки аудио:', error);
                this.updateStatus(`Ошибка загрузки: ${soundData.name}. Проверьте файл: ${soundData.url}`);
            }
        });

        audio.addEventListener('loadstart', () => {
            this.updateStatus(`Загружается: ${soundData.name}...`);
        });

        audio.addEventListener('canplay', () => {
            this.updateStatus(`Сейчас играет: ${soundData.name}`);
        });
    }

  
    private setBackground(className: string): void {
        const body = document.body;
        body.classList.remove('rain-bg', 'summer-bg', 'winter-bg');
        
        if (className) {
            body.classList.add(className);
        }
    }

   
    private updateStatus(message: string): void {
        const statusElement = document.getElementById('current-sound');
        if (statusElement) {
            statusElement.textContent = message;
        }
    }

    
    private updateButtonState(soundType: SoundType, state: 'active' | 'paused' | 'inactive'): void {
        const button = document.querySelector(`[data-sound="${soundType}"]`) as HTMLElement;
        if (button) {
            button.classList.remove('active', 'paused');
            if (state !== 'inactive') {
                button.classList.add(state);
            }
        }
    }
} 