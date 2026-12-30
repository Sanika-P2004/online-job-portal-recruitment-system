fetch("http://localhost:8080/api/jobs")
    .then(response => response.json())
    .then(jobs => {

        let jobsDiv = document.getElementById("jobs");

        jobs.forEach(job => {

            jobsDiv.innerHTML += `
                <div>
                    <h3>${job.title}</h3>

                    <p><b>Company:</b> ${job.company}</p>

                    <p><b>Location:</b> ${job.location}</p>

                    <p><b>Skills:</b> ${job.skills}</p>

                    <p><b>Salary:</b> ${job.salary}</p>

                    <p>${job.description}</p>

                    <button onclick="applyJob(${job.id})">
                        Apply Now
                    </button>

                    <hr>
                </div>
            `;
        });
    })
    .catch(error => {
        console.log("Error:", error);
    });


function applyJob(jobId) {

    let userId = localStorage.getItem("userId");

    if (!userId) {
        alert("Please login first.");
        return;
    }

    fetch("http://localhost:8080/api/applications", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            jobId: Number(jobId),
            userId: Number(userId)
        })
    })
    .then(response => {

        if (!response.ok) {
            throw new Error("Application failed");
        }

        return response.json();
    })
    .then(application => {

        alert("Job applied successfully!");

    })
    .catch(error => {

        alert("Application failed");
        console.log(error);

    });
}