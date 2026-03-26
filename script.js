const quotes = [
    "Stay hungry, stay foolish",
    "Success is built daily",
    "Never give up",
    "Dream big and work hard",
    "My goal is to become a frontend developer"
];

function changeQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    document.getElementById("quote").innerText = quotes[randomIndex];
}