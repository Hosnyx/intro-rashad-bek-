let sharedAudioCtx: AudioContext | null = null;

export const getAudioContext = () => {
  if (!sharedAudioCtx) {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    sharedAudioCtx = new AudioContextClass();
  }
  return sharedAudioCtx;
};

export const initAudio = async () => {
  const ctx = getAudioContext();
  if (ctx.state === 'suspended') {
    await ctx.resume();
  }
};

export const playCinematicDrone = () => {
  try {
    const ctx = getAudioContext();
    if (ctx.state === 'suspended') return; // Cannot play yet
    
    // Deep drone oscillator
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const osc3 = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(32.70, ctx.currentTime); // C1

    osc2.type = 'sawtooth';
    osc2.frequency.setValueAtTime(65.41, ctx.currentTime); // C2

    osc3.type = 'triangle';
    osc3.frequency.setValueAtTime(98.00, ctx.currentTime); // G2 (fifth)
    
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(100, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 15);
    filter.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 35);

    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 5);
    gainNode.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 30);
    gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + 40);

    osc1.connect(filter);
    osc2.connect(filter);
    osc3.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc1.start();
    osc2.start();
    osc3.start();
    osc1.stop(ctx.currentTime + 40);
    osc2.stop(ctx.currentTime + 40);
    osc3.stop(ctx.currentTime + 40);
  } catch (e) {
    console.log("Audio play failed, likely waiting for user interaction.");
  }
};

export const playTextRevealSound = () => {
  try {
    const ctx = getAudioContext();
    if (ctx.state === 'suspended') return;
    
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'triangle';
    // Cinematic high "whoosh/ping"
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(110, ctx.currentTime + 1.5);
    
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1200, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 1.5);
    
    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.1, ctx.currentTime + 0.1);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 1.5);

    osc.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 1.5);
  } catch (e) {}
};

export const playFlashSound = () => {
  try {
    const ctx = getAudioContext();
    
    // Deep Sub Boom
    const subOsc = ctx.createOscillator();
    const subGain = ctx.createGain();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(150, ctx.currentTime);
    subOsc.frequency.exponentialRampToValueAtTime(30, ctx.currentTime + 2);
    
    subGain.gain.setValueAtTime(0, ctx.currentTime);
    subGain.gain.linearRampToValueAtTime(0.8, ctx.currentTime + 0.1);
    subGain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 3);
    
    subOsc.connect(subGain);
    subGain.connect(ctx.destination);
    subOsc.start();
    subOsc.stop(ctx.currentTime + 3);

    // Riser to light
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(220, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1760, ctx.currentTime + 4.0); 
    
    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.2, ctx.currentTime + 2.0);
    gainNode.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 3.5);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 6);
    
    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + 6);

    // Ethereal Noise / Impact
    const bufferSize = ctx.sampleRate * 4; 
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    
    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = buffer;
    
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.setValueAtTime(4000, ctx.currentTime + 2.5);
    noiseFilter.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 5.5);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0, ctx.currentTime);
    noiseGain.gain.setValueAtTime(0, ctx.currentTime + 2.5); 
    noiseGain.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 2.6);
    noiseGain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 5.5);
    
    noiseSource.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    
    noiseSource.start();
  } catch (e) {}
};
