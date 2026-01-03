export class AudioPlayer {
  private static instance: AudioPlayer;
  private speechSynthesis: SpeechSynthesis | null = null;
  private audioContext: AudioContext | null = null;

  private constructor() {
    if (typeof window !== 'undefined') {
      this.speechSynthesis = window.speechSynthesis;
      this.audioContext = new AudioContext();
    }
  }

  public static getInstance(): AudioPlayer {
    if (!AudioPlayer.instance) {
      AudioPlayer.instance = new AudioPlayer();
    }
    return AudioPlayer.instance;
  }

  public speak(text: string, language: 'en' | 'he' = 'en'): Promise<void> {
    return new Promise((resolve) => {
      if (this.speechSynthesis) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = language === 'he' ? 'he-IL' : 'en-US';
        utterance.rate = 0.85; // Slightly slower for clarity
        utterance.pitch = 1.1; // Natural pitch
        
        // Try to find a Hebrew voice if needed
        if (language === 'he') {
          const voices = this.speechSynthesis.getVoices();
          const hebrewVoice = voices.find(voice => 
            voice.lang.startsWith('he') || voice.name.toLowerCase().includes('hebrew')
          );
          if (hebrewVoice) {
            utterance.voice = hebrewVoice;
          }
        }
        
        utterance.onend = () => resolve();
        utterance.onerror = () => resolve();
        
        this.speechSynthesis.speak(utterance);
      } else {
        resolve();
      }
    });
  }

  public playSound(soundUrl: string): void {
    const audio = new Audio(soundUrl);
    audio.play().catch(error => {
      console.error('Error playing sound:', error);
    });
  }

  public stopSpeaking(): void {
    if (this.speechSynthesis) {
      this.speechSynthesis.cancel();
    }
  }

  // Get available voices (useful for debugging)
  public getVoices(): SpeechSynthesisVoice[] {
    if (this.speechSynthesis) {
      return this.speechSynthesis.getVoices();
    }
    return [];
  }
} 