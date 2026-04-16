document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Hindrar sidan från att laddas om

    // Hämta värden
    const name = document.getElementById('name').value;
    
    // Visa ett bekräftelsemeddelande
    const responseMsg = document.getElementById('responseMessage');
    responseMsg.textContent = `Tack ${name}, vi har tagit emot ditt meddelande!`;
    responseMsg.classList.remove('hidden');

    // Nollställ formuläret
    this.reset();
});
