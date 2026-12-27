const spectrum = document.querySelector('#spectra-art');
const context = spectrum.getContext('2d');

if (context) {
  spectrum.width = 1200;
  spectrum.height = 300;
  context.fillStyle = '#101c19';
  context.fillRect(0, 0, spectrum.width, spectrum.height);
  context.strokeStyle = '#42594e';
  for (let x = 0; x < spectrum.width; x += 60) {
    context.beginPath();
    context.moveTo(x, 0);
    context.lineTo(x, spectrum.height);
    context.stroke();
  }
  for (let y = 30; y < spectrum.height; y += 40) {
    context.beginPath();
    context.moveTo(0, y);
    context.lineTo(spectrum.width, y);
    context.stroke();
  }

  for (let x = 0; x < spectrum.width; x += 3) {
    const phrase = Math.sin(x / 130);
    const vibrato = Math.sin(x / 11);
    const envelope = Math.pow(Math.sin(x / 160), 2);
    for (let harmonic = 1; harmonic <= 7; harmonic++) {
      const height = 260 - harmonic * 27 - phrase * harmonic * 2 - vibrato * harmonic;
      const energy = envelope * (1 - harmonic / 10);
      context.fillStyle = `rgba(155, 236, 114, ${energy * .45})`;
      context.fillRect(x, height - 5, 3, 10);
      context.fillStyle = `rgba(225, 251, 143, ${energy})`;
      context.fillRect(x, height - 1, 3, 2);
    }
  }
}
