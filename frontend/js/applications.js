fetch("http://localhost:8080/api/applications")
    .then(response => response.json())
    .then(applications => {

        let applicationsDiv = document.getElementById("applications");

        if (applications.length === 0) {
            applicationsDiv.innerHTML = "<p>No applications found.</p>";
            return;
        }

        applications.forEach(application => {

            applicationsDiv.innerHTML += `
                <div>
                    <h3>Application ID: ${application.id}</h3>

                    <p><b>Job ID:</b> ${application.jobId}</p>

                    <p><b>User ID:</b> ${application.userId}</p>

                    <p><b>Status:</b> ${application.status}</p>

                    <hr>
                </div>
            `;
        });
    })
    .catch(error => {
        console.log("Error:", error);
    });