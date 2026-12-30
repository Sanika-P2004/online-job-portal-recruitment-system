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

                    <p><b>Applicant User ID:</b> ${application.userId}</p>

                    <p><b>Status:</b> ${application.status}</p>

                    <button onclick="updateStatus(${application.id}, 'ACCEPTED')">
                        Accept
                    </button>

                    <button onclick="updateStatus(${application.id}, 'REJECTED')">
                        Reject
                    </button>

                    <hr>
                </div>
            `;
        });
    })
    .catch(error => {
        console.log("Error:", error);
    });


function updateStatus(id, status) {

    fetch("http://localhost:8080/api/applications/" + id, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            status: status
        })
    })
    .then(response => response.json())
    .then(application => {

        alert("Application status updated to " + status);

        location.reload();

    })
    .catch(error => {

        alert("Failed to update status");
        console.log(error);

    });
}