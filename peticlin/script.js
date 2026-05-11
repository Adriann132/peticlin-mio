document.addEventListener('DOMContentLoaded', () => {
    const navItems = document.querySelectorAll('.nav-item');
    const views = document.querySelectorAll('.view');
    const attendBtns = document.querySelectorAll('.attend-btn');
    
    // Bottom Navigation Logic
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active class from all nav items and views
            navItems.forEach(nav => nav.classList.remove('active'));
            views.forEach(view => view.classList.remove('active'));
            
            // Add active class to clicked nav item
            item.classList.add('active');
            
            // Show corresponding view
            const targetId = item.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
            
            // Small animation for Header (hide on profile)
            const header = document.querySelector('.app-header');
            if(targetId === 'view-profile') {
                header.style.display = 'none';
            } else {
                header.style.display = 'block';
            }
        });
    });

    // Attend Button Interaction
    attendBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            if (this.classList.contains('btn-primary')) {
                // Switch to outlined (cancel attendance)
                this.classList.remove('btn-primary');
                this.classList.add('btn-outline');
                this.textContent = 'Asistiré';
            } else {
                // Switch to primary (confirm attendance)
                this.classList.remove('btn-outline');
                this.classList.add('btn-primary');
                this.textContent = 'Confirmado ✔';
            }
        });
    });
});
