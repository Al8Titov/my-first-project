
export interface SoundData {
    name: string;
    url: string;
    backgroundClass: string;
}

export interface AudioManager {
    currentAudio: HTMLAudioElement | null;
    currentSound: string | null;
    isPaused: boolean;
    volume: number;
}


export type SoundType = 'rain' | 'summer' | 'winter'; 