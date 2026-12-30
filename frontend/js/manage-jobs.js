fetch("http://localhost:8080/api/jobs")
    .then(response => response.json())
    .then(jobs => {

        let jobsDiv = document.getElementById("jobs");

        if (jobs.length === 0) {
            jobsDiv.innerHTML = "<p>No jobs found.</p>";
            return;
        }

        jobs.forEach(job => {

            jobsDiv.innerHTML += `
                <div>
                    <h3>${job.title}</h3>

                    <p><b>Company:</b> ${job.company}</p>

                    <p><b>Location:</b> ${job.location}</p>

                    <p><b>Skills:</b> ${job.skills}</p>

                    <p><b>Salary:</b> ${job.salary}</p>

                    <p>${job.description}</p>

                    <button onclick="editJob(${job.id})">
                        Edit
                    </button>

                    <button onclick="deleteJob(${job.id})">
                        Delete
                    </button>

                    <hr>
                </div>
            `;
        });
    })
    .catch(error => {
        console.log("Error:", error);
    });


function editJob(id) {

    let title = prompt("Enter new job title:");
    let company = prompt("Enter company:");
    let location = prompt("Enter location:");
    let skills = prompt("Enter skills:");
    let salary = prompt("Enter salary:");
    let description = prompt("Enter description:");

    if (!title || !company || !location) {
        alert("Please enter required details.");
        return;
    }

    fetch("http://localhost:8080/api/jobs/" + id, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title: title,
            company: company,
            location: location,
            skills: skills,
            salary: salary,
            description: description
        })
    })
    .then(response => response.json())
    .then(job => {

        alert("Job updated successfully!");

        window.location.reload();

    })
    .catch(error => {

        alert("Failed to update job");
        console.log(error);

    });
}


function deleteJob(id) {

    if (!confirm("Are you sure you want to delete this job?")) {
        return;
    }

    fetch("http://localhost:8080/api/jobs/" + id, {
        method: "DELETE"
    })
    .then(response => response.text())
    .then(message => {

        alert(message);

        window.location.reload();

    })
    .catch(error => {

        alert("Failed to update job");
        console.log(error);

    });
}