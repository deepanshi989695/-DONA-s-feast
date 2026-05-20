document.addEventListener('DOMContentLoaded', () => {
    // Menu specific logic can be placed here
    const sidebarLinks = document.querySelectorAll('.menu-sidebar-link');
    sidebarLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Optional: add active state logic here
            sidebarLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
});
