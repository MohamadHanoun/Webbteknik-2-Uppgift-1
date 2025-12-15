/* Uppgift 1 */

// Globala konstanter och variabler
const wordList = [
  "BLOMMA",
  "LASTBIL",
  "SOPTUNNA",
  "KÖKSBORD",
  "RADIOAPPARAT",
  "VINTER",
  "SOMMAR",
  "DATORMUS",
  "LEJON",
  "ELEFANT",
  "JULTOMTE",
  "SKOGSHYDDA",
  "BILNUMMER",
  "BLYERTSPENNA",
  "SUDDGUMMI",
  "KLÄDSKÅP",
  "VEDSPIS",
  "LJUSSTAKE",
  "SKRIVBORD",
  "ELDGAFFEL",
  "STEKPANNA",
  "KASTRULL",
  "KAFFEBRYGGARE",
  "TALLRIK",
  "SOFFBORD",
  "TRASMATTA",
  "FLYGPLAN",
  "FLYGPLATS",
  "TANGENTBORD",
  "DATORSPEL",
  "WEBBPLATS",
  "TELEFON",
  "STJÄRNA",
  "KANELBULLE",
  "SEMLA",
  "ÄPPELPAJ",
  "BLÅBÄR",
  "LINGONSYLT",
  "TRAKTOR",
  "CYKELKEDJA",
  "BOKHYLLA",
  "BOKSTAV",
  "GRILLPLATS",
  "SOLSTOL",
  "BADPLATS",
  "SNÖGUBBE",
  "PARAPLY",
]; // Lista (array) med ord som ska väljas slumpmässigt

const startButton = document.querySelector("#start"); // button-element för startknappen
const infoElement = document.querySelector("#message"); // div-element för meddelanden
const letterButtons = document.querySelectorAll("#letterButtons button"); // Array med button-element för bokstavsknapparna
const hangmanImage = document.querySelector("#hangman"); // img-elementet för bilder på galgen och gubben
let guessNr; // Nummer för aktuell bild som visas (0-6)
let randomWord; // Textsträng med det ord som slumpmässigt väljs ur wordList
let boxElements; // Array med span-element för bokstäverna i ordet
let startTime; // Tid då spelet startas

// --------------------------------------------------
// Global setup

startButton.addEventListener("click", startGame);
letterButtons.forEach(function (btn) {
  btn.addEventListener("click", guessLetter);
});

startButton.disabled = false;

letterButtons.forEach(function (btn) {
  btn.disabled = true;
});

// --------------------------------------------------
// Initiera ett nytt spel. Visa första bilden (h0.png),
// sätt bildnummer till 0, inaktivera startknapp och aktivera bokstavsknappar.
function startGame() {
hangmanImage.src = "img/h0.png";
guessNr = 0;

startButton.disabled = true;

for (let i = 0; i < letterButtons.length; i++) {
  letterButtons[i].disabled = false;
}

infoElement.textContent = "";

startTime = new Date().getTime();

selectRandomWord();
}
// --------------------------------------------------
// Ett ord väljs slumpmässigt. Visa en ruta för varje bokstav i ordet
// Ordet ska ej vara samma som föregående ord, om man spelar flera gånger
function selectRandomWord() {
let prevWord = randomWord;

randomWord = wordList[Math.floor(Math.random() * wordList.length)];
while (wordList.length > 1 && randomWord === prevWord) {
  randomWord = wordList[Math.floor(Math.random() * wordList.length)];
}

let boxes = document.querySelector("#boxes");
boxes.innerHTML = "";

for (let i = 0; i < randomWord.length; i++) {
  let span = document.createElement("span");
  boxes.appendChild(span);
}
boxElements = document.querySelectorAll("#boxes span");
console.log(boxElements);
}

// --------------------------------------------------
// Kontrollera om bokstaven finns i ordet och skriv i så fall ut den.
// Om bokstaven ej finns, uppdateras bilden med galgen och gubben
// Om alla bokstäver är gissade eller om den sista bilden visades, avslutas spelet
function guessLetter(event) {
  // event är klickhändelsen från en bokstavsknapp
  
let button = event.target;
  button.disabled = true;
  let letter = button.textContent;
  let found = false;

  for (let i = 0; i < randomWord.length; i++) {
    if (randomWord[i] === letter) {
      boxElements[i].textContent = letter;
      boxElements[i].classList.add("marked");
      found = true;
    }
  }

  if (found === false) {
    guessNr = guessNr + 1;
    hangmanImage.src = "img/h" + guessNr + ".png";

    if (guessNr >= 6) {
      endGame(true);
      return;
    }
  }

  let allFound = true;
  for (let i = 0; i < boxElements.length; i++) {
    if (boxElements[i].classList.contains("marked") === false) {
      allFound = false;
      break;
    }
  }

  if (allFound === true) {
    endGame(false);
  }
}
// --------------------------------------------------
// Avsluta spelet genom att skriva ut ett meddelande och
// sedan aktivera startknappen och inaktivera bokstavsknapparna
function endGame(manHanged) {
  // manHanged är true eller false
  let endTime = new Date().getTime();
let seconds = Math.round((endTime - startTime) / 1000);

if (manHanged === true) {
  infoElement.textContent =
    "Gubben blev hängd! Ordet var: " + randomWord + ". Tid: " + seconds + " sekunder.";
} else {
  infoElement.textContent =
    "Grattis! Du gissade rätt. Tid: " + seconds + " sekunder.";
}

startButton.disabled = false;

for (let i = 0; i < letterButtons.length; i++) {
  letterButtons[i].disabled = true;
}
}
