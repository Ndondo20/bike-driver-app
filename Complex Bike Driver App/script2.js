// Fetch driver data and displaybon profile page
fetch('api/drivers/:driverId')
.then(response => response.json())
.then(data =>) {
    document.getElementById('driver-name').textContent = data.name;
    document.getElementById('driver-rating').textContent = data.rating;
    const jobHistory = document.getElementById('job-history');
    data.jobHistory.forEach(job => {
        const jobListItem = document.createElement('li');
        jobListItem.textContent = ${job.jobType} - ${job.date}`;
        jobHistory.appendChild(jobListItem);
    });
    })
    .catch(error => console.error(error));
