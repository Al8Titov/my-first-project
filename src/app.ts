import { AudioController } from './audioManager.js';
import { SoundType } from './types.js';

class NatureSoundsApp {
    private audioController: AudioController;

    constructor() {
        this.audioController = new AudioController();
        this.initializeApp();
    }

    
    private initializeApp(): void {
        this.setupVolumeControl();
        this.setupSoundButtons();
        this.setupKeyboardControls();
        console.log('Приложение "Звуки Природы" инициализировано');
    }

    
    private setupVolumeControl(): void {
        const volumeSlider = document.getElementById('volume') as HTMLInputElement;
        const volumeValue = document.getElementById('volume-value');

        if (volumeSlider && volumeValue) {
         
            const initialVolume = this.audioController.getVolume() * 100;
            volumeSlider.value = initialVolume.toString();
            volumeValue.textContent = `${Math.round(initialVolume)}%`;

      
            volumeSlider.addEventListener('input', (e) => {
                const target = e.target as HTMLInputElement;
                const volume = parseInt(target.value) / 100;
                this.audioController.setVolume(volume);
                volumeValue.textContent = `${target.value}%`;
            });
        }
    }

   
    private setupSoundButtons(): void {
        const soundButtons = document.querySelectorAll('.sound-btn');

        soundButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const target = e.currentTarget as HTMLElement;
                const soundType = target.getAttribute('data-sound') as SoundType;
                
                if (soundType) {
                    this.audioController.playSound(soundType);
                }
            });
        });
    }

   
    private setupKeyboardControls(): void {
        document.addEventListener('keydown', (e) => {
            switch (e.key.toLowerCase()) {
                case ' ':
                    e.preventDefault();
                    this.togglePlayPause();
                    break;
                case 'escape':
                    this.audioController.stopCurrentSound();
                    break;
                case '1':
                case '2':
                case '3':
                    const soundIndex = parseInt(e.key) - 1;
                    const soundTypes: SoundType[] = ['rain', 'summer', 'winter'];
                    if (soundIndex >= 0 && soundIndex < soundTypes.length) {
                        this.audioController.playSound(soundTypes[soundIndex]);
                    }
                    break;
            }
        });
    }

   
    private togglePlayPause(): void {
        const currentSound = this.audioController.getCurrentSound();
        if (!currentSound) return;

        if (this.audioController.isPaused()) {
            this.audioController.resume();
        } else {
            this.audioController.pause();
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new NatureSoundsApp();
}); 