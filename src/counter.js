export function setupCounter(button, display) {
  let count = 0;

  const updateDisplay = () => {
    display.textContent = count;
  };

  button.addEventListener('click', () => {
    count++;
    updateDisplay();
  });

  updateDisplay();
}
