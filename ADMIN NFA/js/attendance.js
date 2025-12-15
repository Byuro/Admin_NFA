console.log("Attendance dashboard loaded");

const modal = document.getElementById('actionModal');
let currentRow = null;

document.querySelectorAll('.actions-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        currentRow = e.target.closest('tr');
        modal.style.display = 'flex';
    });
});

function closeModal() {
    modal.style.display = 'none';
}

window.addEventListener('click', (e) => {
    if(e.target === modal) closeModal();
});