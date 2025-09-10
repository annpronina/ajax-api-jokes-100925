const btn = document.getElementById("newJokeBtn");
const cardEl = document.getElementById("card");
const setupEl = document.getElementById("setup");
const punchEl = document.getElementById("delivery");
const statusCont = document.getElementById("status");

async function loadJoke() {
  cardEl.classList.add('hidden');
  
  try {
    statusCont.textContent = "Loading ...";

    const response = await fetch('https://v2.jokeapi.dev/joke/Any?type=twopart');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data = await response.json();

    setupEl.textContent = data.setup;
    punchEl.textContent = data.delivery;
    cardEl.classList.remove('hidden');
    statusCont.textContent = " ";
  
  } catch (err) {
    console.error(err);
    '❗️ Something went wrong. Please try again.';
  }
}

btn.addEventListener('click', loadJoke);
