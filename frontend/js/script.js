const API_URL = 'http://localhost:5000/api';

// Fetch and display temples
async function loadTemples() {
    const templeList = document.getElementById('temple-list');
    if (!templeList) return;

    try {
        const response = await fetch(`${API_URL}/temples`);
        const temples = await response.json();

        templeList.innerHTML = '';
        temples.forEach(temple => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <h3>${temple.name}</h3>
                <p><strong>Location:</strong> ${temple.location}</p>
                <p>${temple.description}</p>
            `;
            templeList.appendChild(card);
        });
    } catch (error) {
        templeList.innerHTML = '<div class="card"><h3>Error Loading Temples</h3><p>Please make sure the backend is running.</p></div>';
        console.error('Fetch error:', error);
    }
}

// Handle Pooja Booking
async function handleBooking(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const date = document.getElementById('date').value;
    const pooja_type = document.getElementById('pooja_type').value;

    try {
        const response = await fetch(`${API_URL}/bookings`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, date, pooja_type })
        });

        const result = await response.json();
        if (response.ok) {
            alert(`Pooja booked successfully! Booking ID: ${result.id}`);
            event.target.reset();
        } else {
            alert(`Booking failed: ${result.error}`);
        }
    } catch (error) {
        alert('Error submitting booking. Please check the console.');
        console.error('Booking error:', error);
    }
}

// Handle Donation
async function handleDonation(event) {
    event.preventDefault();

    const name = document.getElementById('donor_name').value;
    const amount = document.getElementById('amount').value;

    try {
        const response = await fetch(`${API_URL}/donations`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, amount })
        });

        const result = await response.json();
        if (response.ok) {
            alert(`Donation of ₹${amount} received! Thank you for your support. Reference ID: ${result.id}`);
            event.target.reset();
        } else {
            alert(`Donation failed: ${result.error}`);
        }
    } catch (error) {
        alert('Error submitting donation. Please check the console.');
        console.error('Donation error:', error);
    }
}
