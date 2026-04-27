document.getElementById('feedbackForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const feedback = document.getElementById('feedback').value;
    if (name && email && feedback) {
        alert('Thank you for your feedback!');
        // Here you could send the data to a server, but for now, just alert
    } else {
        alert('Please fill in all fields.');
    }
});