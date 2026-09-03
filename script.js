// Add simple interactive click animation or tracking if needed
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.link-card');
    
    cards.forEach(card => {
        card.addEventListener('click', () => {
            console.log(`Clicked on: ${card.querySelector('.title').textContent}`);
        });
    });
});