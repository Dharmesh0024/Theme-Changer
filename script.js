const root = document.querySelector(':root');
const btns = document.querySelectorAll('.btn');

btns.forEach(function(btn) {
  btn.addEventListener('click', function() {
    if (btn.classList.contains('btn1')) {
      root.style.setProperty('--theam-color', "#3498db");
    } else if (btn.classList.contains('btn2')) {
      root.style.setProperty('--theam-color', "#ff1756");
    } else if (btn.classList.contains('btn3')) {
      root.style.setProperty('--theam-color', "#1cb65d");
    } else if (btn.classList.contains('btn4')) {
      root.style.setProperty('--theam-color', "#8e44ad");
    } else if (btn.classList.contains('btn5')) {
      root.style.setProperty('--theam-color', "#f4b932");
    }
  });
});