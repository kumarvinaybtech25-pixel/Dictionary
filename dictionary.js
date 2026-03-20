const input = document.getElementById("wordInput");
const result = document.getElementById("result");
const toggleBtn = document.getElementById("toggleMode");


toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  toggleBtn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

async function searchWord() {
  const word = input.value.trim();

  if (!word) {
    result.innerHTML = "<p>Enter a word</p>";
    return;
  }

  result.innerHTML = "⏳ Loading...";

  try {
    const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
    const data = await res.json();

    if (data.title) {
      result.innerHTML = "<p>❌ Word not found</p>";
      return;
    }

    displayResult(data[0]);

  } catch (err) {
    result.innerHTML = "<p>Error fetching data</p>";
  }
}

function displayResult(data) {
  let html = `
    <div class="word">${data.word}</div>
    <div>${data.phonetic || ""}</div>
  `;

  data.meanings.forEach(meaning => {
    html += `<div class="meaning-block">`;
    html += `<strong>${meaning.partOfSpeech}</strong>`;

    meaning.definitions.forEach(def => {
      html += `<p>• ${def.definition}</p>`;
      if (def.example) {
        html += `<p class="example">"${def.example}"</p>`;
      }
    });

    html += `</div>`;
  });

  result.innerHTML = html;
}


input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    searchWord();
  }
});