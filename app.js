import { hex } from "wcag-contrast";

const foregroundInput = document.getElementById("foreground");
const backgroundInput = document.getElementById("background");
const button = document.getElementById("checkBtn");
const resultDiv = document.getElementById("result");
const preview = document.getElementById("preview");

button.addEventListener("click", () => {
  const fg = foregroundInput.value;
  const bg = backgroundInput.value;

  const ratio = hex(fg, bg);

  let wcagLevel = "";

  if (ratio >= 7) {
    wcagLevel = "AAA Pass";
  } else if (ratio >= 4.5) {
    wcagLevel = "AA Pass";
  } else {
    wcagLevel = "Fail";
  }

  resultDiv.innerHTML = `
    <p><strong>Contrast Ratio:</strong> ${ratio.toFixed(2)}</p>
    <p><strong>WCAG Level:</strong> ${wcagLevel}</p>
  `;

  preview.style.color = fg;
  preview.style.backgroundColor = bg;
});
