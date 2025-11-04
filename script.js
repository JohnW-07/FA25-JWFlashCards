const flashcards = [
    { term: "HTML", def: "HyperText Markup Language" },
    { term: "CSS", def: "Cascading Style Sheets" },
    { term: "JavaScript", def: "Programming language of the web" }
];

// You can use flashcards.length to get the length of the array

// These two variables will come in handy
let currentIndex = 0;
let showingTerm = true;

// Start with this function to simply display the card
function displayCard() {
    const card = document.getElementById("flashcard");
    
    if (showingTerm) {
        card.innerHTML = `<h2>${flashcards[currentIndex].term}</h2>`;
    } else {
        card.innerHTML = `<p>${flashcards[currentIndex].def}</p>`;
    }

}

function flipCard() {
    showingTerm = !showingTerm;
    displayCard();
}

function addCard() {
    const term = document.getElementById("new-term").value;
    const def =  document.getElementById("new-definition").value;
    
    flashcards.push({ term, def });
}

function nextCard() {
    currentIndex = (currentIndex + 1) % flashcards.length;
    displayCard();   
}

function prevCard() {
    currentIndex = (currentIndex - 1 + flashcards.length) % flashcards.length;
    displayCard();
}
//event listeners
const addCardBtn = document.getElementById("add-card-btn");
addCardBtn.onclick = addCard;

const nextCardBtn = document.getElementById("next-btn");
nextCardBtn.onclick = nextCard;

const flipCardBtn = document.getElementById("flashcard");
flipCardBtn.onclick = flipCard;

const prevCardBtn = document.getElementById("prev-btn");
prevCardBtn.onclick = prevCard;
// The rest of the code you will write is a part of event listeners

// This line will display the card when the page is refreshed
window.onload = displayCard;
