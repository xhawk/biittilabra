// Audio utility for Web Audio API sound generation

let audioContext: AudioContext | null = null;

export function getAudioContext(): AudioContext {
  if (!audioContext) {
    audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  return audioContext;
}

export async function resumeAudioContext(): Promise<void> {
  const ctx = getAudioContext();
  if (ctx.state === 'suspended') {
    await ctx.resume();
  }
}

// Load audio sample from URL and decode to AudioBuffer
async function loadSample(url: string): Promise<AudioBuffer> {
  const ctx = getAudioContext();
  const response = await fetch(url);
  const arrayBuffer = await response.arrayBuffer();
  return ctx.decodeAudioData(arrayBuffer);
}

// Create pitch-shifted version of a buffer by changing playback rate
async function createPitchShiftedBuffer(originalBuffer: AudioBuffer, pitchRatio: number): Promise<AudioBuffer> {
  const ctx = getAudioContext();
  // Create offline context to render the pitch-shifted audio
  const offlineCtx = new OfflineAudioContext(
    originalBuffer.numberOfChannels,
    Math.ceil(originalBuffer.length / pitchRatio),
    ctx.sampleRate
  );
  
  const source = offlineCtx.createBufferSource();
  source.buffer = originalBuffer;
  source.playbackRate.value = pitchRatio;
  source.connect(offlineCtx.destination);
  source.start(0);
  
  return offlineCtx.startRendering();
}

// Cache for loaded samples
const sampleCache: Map<string, AudioBuffer> = new Map();

async function getOrLoadSample(sampleName: string): Promise<AudioBuffer> {
  if (sampleCache.has(sampleName)) {
    return sampleCache.get(sampleName)!;
  }
  
  const buffer = await loadSample(`/sounds/${sampleName}.wav`);
  sampleCache.set(sampleName, buffer);
  return buffer;
}

// Generate a kick drum sound programmatically
export function createKickSound(variant: 'hi' | 'lo'): AudioBuffer {
  const ctx = getAudioContext();
  const sampleRate = ctx.sampleRate;
  const duration = variant === 'hi' ? 0.3 : 0.5; // hi is shorter, lo is longer
  const length = Math.ceil(sampleRate * duration);
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);

  // Kick parameters based on variant
  const freqStart = variant === 'hi' ? 150 : 80;
  const freqEnd = variant === 'hi' ? 60 : 40;
  const decay = variant === 'hi' ? 0.15 : 0.3;

  for (let i = 0; i < length; i++) {
    const t = i / sampleRate;
    const progress = t / duration;
    
    // Frequency sweep (pitch drop)
    const freq = freqStart * Math.pow(freqEnd / freqStart, progress);
    
    // Amplitude envelope
    const env = Math.exp(-t / decay);
    
    // Sine wave with frequency sweep
    const phase = 2 * Math.PI * freq * t;
    data[i] = Math.sin(phase) * env * 0.8;
    
    // Add click/transient at start for punch
    if (t < 0.01) {
      data[i] += Math.sin(2 * Math.PI * 2000 * t) * Math.exp(-t / 0.005) * 0.3;
    }
  }

  return buffer;
}

// Generate a snare sound
export function createSnareSound(variant: 'hi' | 'lo'): AudioBuffer {
  const ctx = getAudioContext();
  const sampleRate = ctx.sampleRate;
  const duration = variant === 'hi' ? 0.2 : 0.3;
  const length = Math.ceil(sampleRate * duration);
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);

  const toneFreq = variant === 'hi' ? 200 : 150;
  const noiseDecay = variant === 'hi' ? 0.08 : 0.15;
  const toneDecay = variant === 'hi' ? 0.1 : 0.2;

  for (let i = 0; i < length; i++) {
    const t = i / sampleRate;
    const env = Math.exp(-t / noiseDecay);
    const toneEnv = Math.exp(-t / toneDecay);
    
    // Noise component
    const noise = (Math.random() * 2 - 1) * env * 0.6;
    
    // Tone component
    const tone = Math.sin(2 * Math.PI * toneFreq * t) * toneEnv * 0.4;
    
    data[i] = noise + tone;
  }

  return buffer;
}

// Generate a hi-hat sound
export function createHiHatSound(variant: 'hi' | 'lo'): AudioBuffer {
  const ctx = getAudioContext();
  const sampleRate = ctx.sampleRate;
  const duration = variant === 'hi' ? 0.1 : 0.2;
  const length = Math.ceil(sampleRate * duration);
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);

  const decay = variant === 'hi' ? 0.03 : 0.08;

  for (let i = 0; i < length; i++) {
    const t = i / sampleRate;
    const env = Math.exp(-t / decay);
    
    // Metallic noise with multiple frequencies
    let sample = 0;
    for (const freq of [2000, 4000, 6000, 8000, 12000]) {
      sample += Math.sin(2 * Math.PI * freq * t) * (Math.random() * 0.5 + 0.5);
    }
    
    data[i] = (sample / 5) * env * (variant === 'hi' ? 0.5 : 0.4);
  }

  return buffer;
}

// Create clap sound from sample (hi = original, lo = pitch-shifted down)
export async function createClapSound(variant: 'hi' | 'lo'): Promise<AudioBuffer> {
  const originalBuffer = await getOrLoadSample('clap');
  
  if (variant === 'hi') {
    return originalBuffer;
  }
  
  // Lo variant: pitch down by ~5 semitones (ratio ≈ 0.67)
  return createPitchShiftedBuffer(originalBuffer, 0.67);
}

// Create tom sound from sample (hi = original, lo = pitch-shifted down)
export async function createTomSound(variant: 'hi' | 'lo'): Promise<AudioBuffer> {
  const originalBuffer = await getOrLoadSample('tom');
  
  if (variant === 'hi') {
    return originalBuffer;
  }
  
  // Lo variant: pitch down by ~5 semitones (ratio ≈ 0.67) to sound deeper/lower
  return createPitchShiftedBuffer(originalBuffer, 0.67);
}

// Sound cache
const soundCache: Map<string, AudioBuffer> = new Map();

function getCacheKey(soundType: string, variant: 'hi' | 'lo'): string {
  return `${soundType}-${variant}`;
}

export async function getOrCreateSound(soundType: string, variant: 'hi' | 'lo'): Promise<AudioBuffer> {
  const key = getCacheKey(soundType, variant);
  
  if (soundCache.has(key)) {
    return soundCache.get(key)!;
  }

  let buffer: AudioBuffer;
  
  switch (soundType) {
    case 'kick':
      buffer = createKickSound(variant);
      break;
    case 'snare':
      buffer = createSnareSound(variant);
      break;
    case 'hihat':
      buffer = createHiHatSound(variant);
      break;
    case 'clap':
      buffer = await createClapSound(variant);
      break;
    case 'tom':
      buffer = await createTomSound(variant);
      break;
    default:
      buffer = createKickSound(variant);
  }
  
  soundCache.set(key, buffer);
  return buffer;
}

export async function playSound(soundType: string, variant: 'hi' | 'lo', volume: number = 1.0): Promise<void> {
  const ctx = getAudioContext();
  const buffer = await getOrCreateSound(soundType, variant);
  
  const source = ctx.createBufferSource();
  const gainNode = ctx.createGain();
  
  source.buffer = buffer;
  gainNode.gain.value = volume;
  
  source.connect(gainNode);
  gainNode.connect(ctx.destination);
  
  source.start(0);
}

// Master gain for overall volume control
let masterGain: GainNode | null = null;

export function getMasterGain(): GainNode {
  if (!masterGain) {
    const ctx = getAudioContext();
    masterGain = ctx.createGain();
    masterGain.connect(ctx.destination);
    masterGain.gain.value = 0.7;
  }
  return masterGain;
}

export function setMasterVolume(volume: number): void {
  const gain = getMasterGain();
  gain.gain.value = Math.max(0, Math.min(1, volume));
}
