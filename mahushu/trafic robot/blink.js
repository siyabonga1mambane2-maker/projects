const lights = document.querySelectorAll('.light');
let currentLight = 0;

function changeLight() {
    lights.forEach((light, index) => {
        light.classList.remove('active');
        if (index === currentLight) {
            light.classList.add('active');
        }
    });

    currentLight = (currentLight + 1) % 3;
}

changeLight(); // Initialize the first light
setInterval(changeLight, 3000); // Change light every 3 seconds0


// script.js
document.addEventListener("DOMContentLoaded", () => {
  const lights = document.querySelectorAll(".light");
  let current = 0; // start with red

  function changeLight() {
    // Remove "active" from all lights
    lights.forEach(light => light.classList.remove("active"));

    // Add "active" to the current light
    lights[current].classList.add("active");

    // Cycle: red -> green -> yellow -> back to red
    if (current === 0) {
      // red stays 5s
      setTimeout(() => {
        current = 2; // jump to green
        changeLight();
      }, 3000);
    } else if (current === 2) {
      // green stays 5s
      setTimeout(() => {
        current = 1; // then yellow
        changeLight();
      }, 3000);
    } else if (current === 1) {
      // yellow stays 1s
      setTimeout(() => {
        current = 0; // back to red
        changeLight();
      }, 1000);
    }
  }

  changeLight(); // start the cycle
});