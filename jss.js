function ubahStyle() {
  const heads = document.querySelectorAll('h1, h2, h3, h4, h5');
  heads.forEach(el => {
    el.style.color = acakWarna();
    el.style.backgroundColor = acakWarna();
    el.style.fontSize = (14 + Math.random() * 20) + "px";
    el.style.fontWeight = "bold";
    el.style.textAlign = ["left", "center", "right"][Math.floor(Math.random() * 3)];
    el.style.letterSpacing = (Math.random() * 3) + "px";
    el.style.lineHeight = (1 + Math.random() * 0.5).toFixed(2);
    el.style.textDecoration = ["none", "underline", "overline"][Math.floor(Math.random() * 3)];
    el.style.transform = `rotate(${Math.floor(Math.random() * 10) - 5}deg)`;
    el.style.opacity = (0.7 + Math.random() * 0.3).toFixed(2);
  });
}

function acakWarna() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

function resetStyle() {
  const heads = document.querySelectorAll('h1, h2, h3, h4, h5');
  heads.forEach(el => el.removeAttribute('style'));
}
