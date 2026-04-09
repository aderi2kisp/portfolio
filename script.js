const jobs = document.getElementById("typing-text");

function typingText() {
  const data = [" Web Developer", "Software Engineer"];
  let waktu = 100;

  for (let i = 0; i < data.length; i++) {
    for (let j = 0; j < data[i].length; j++) {
      setTimeout(() => {
        jobs.innerHTML += data[i][j];
      }, waktu);
      waktu += 100;
    }

    waktu += 1000;

    for (let k = data[i].length; k > 0; k--) {
      setTimeout(() => {
        jobs.innerHTML = jobs.innerHTML.slice(0, k - 1);
      }, waktu);
      waktu += 100;
    }
  }

  setTimeout(typingText, waktu);
}
typingText();
