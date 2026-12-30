fetch("http://localhost:8080/api/users")
    .then(response => response.json())
    .then(users => {

        let usersDiv = document.getElementById("users");

        users.forEach(user => {

            usersDiv.innerHTML += `
                <div>
                    <p><b>ID:</b> ${user.id}</p>
                    <p><b>Name:</b> ${user.name}</p>
                    <p><b>Email:</b> ${user.email}</p>
                    <p><b>Role:</b> ${user.role}</p>
                    <hr>
                </div>
            `;
        });
    })
    .catch(error => {
        console.log("Users Error:", error);
    });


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
                    <hr>
                </div>
            `;
        });
    })
    .catch(error => {
        console.log("Jobs Error:", error);
    });


fetch("http://localhost:8080/api/applications")
    .then(response => response.json())
    .then(applications => {

        let applicationsDiv =
            document.getElementById("applications");

        applications.forEach(application => {

            applicationsDiv.innerHTML += `
                <div>
                    <p><b>Application ID:</b> ${application.id}</p>
                    <p><b>Job ID:</b> ${application.jobId}</p>
                    <p><b>User ID:</b> ${application.userId}</p>
                    <p><b>Status:</b> ${application.status}</p>
                    <hr>
                </div>
            `;
        });
    })
    .catch(error => {
        console.log("Applications Error:", error);
    });