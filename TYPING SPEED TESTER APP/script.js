const typing = document.getElementById("inputText");

let startTime = null;

typing.addEventListener("input", (e) => {
  const result = document.getElementById("speedResult");
  const typed = e.target.value;

  // Start the timer on first input
  if (!startTime) {
    startTime = Date.now();
  }

  // Count characters
  const characters = typed.length;

  // Calculate time elapsed in seconds
  const elapsed = (Date.now() - startTime) / 1000;

  // Create or update result text
  result.innerHTML = ""; // Clear previous result
  const text = document.createElement("h2");
  text.innerText = `You have typed ${characters} characters in ${elapsed.toFixed(
    2
  )} seconds`;
  result.appendChild(text);
});
