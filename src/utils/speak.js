export const speakText = (text) => {
  if (!window.speechSynthesis) return;

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = 1;
  utterance.pitch = 1;

  window.speechSynthesis.speak(utterance);
};

export const stopSpeaking = () => {
  window.speechSynthesis.cancel();
};

export const pauseSpeaking = () => {
  if (window.speechSynthesis.speaking) {
    window.speechSynthesis.pause();
  }
};

export const resumeSpeaking = () => {
  if (window.speechSynthesis.paused) {
    window.speechSynthesis.resume();
  }
};
