// Auto-update current date and time
        function updateDateTime() {
            const now = new Date();
            const dateStr = now.toLocaleDateString('en-GB').replace(/\//g, '/');
            const timeStr = now.toLocaleTimeString('en-GB');
            document.querySelector('.date-info p').innerHTML = `<strong>Current Date:</strong> ${dateStr} ${timeStr}`;
        }

        // Initialize
        window.addEventListener('DOMContentLoaded', function() {
            updateDateTime();
            setInterval(updateDateTime, 1000); // Update time every second
        });