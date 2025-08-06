// ...existing code ...

//Register driver
registerBtn.addEventListener('click', (e) => {
    e.preventDefault()
    const driverData = {
        // ... existing fields ...
        jobTypes: Array.from(document.querySelectorAll('jobTypes option:cheked')).map(Option.value),
        availability: Array.from(document.querySelectorAll('input[name="availability"]:checked')).map(checkbox => checkbox),
        vehicleMake: document.getElementById('vehicleMake').value,
        vehicleModel: document.getElementById('vehicleModel').value,
        vehicleYear: document.getElementById('vehicleYear').value,
    };
    // ... existing code ...
})