document.addEventListener('DOMContentLoaded', () => {
    // --- Reservation Form Logic ---
    const reservationForm = document.querySelector('.reservation-form-container form');
    const reservationModal = document.getElementById('reservationModal');
    const modalOkBtn = document.getElementById('modalOkBtn');

    if (reservationForm && reservationModal && modalOkBtn) {
        reservationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            reservationModal.style.display = 'flex';
        });

        modalOkBtn.addEventListener('click', () => {
            reservationModal.style.display = 'none';
            reservationForm.reset();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});
