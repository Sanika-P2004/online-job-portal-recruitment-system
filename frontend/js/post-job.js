function postJob() {

    let title = document.getElementById("title").value;
    let company = document.getElementById("company").value;
    let location = document.getElementById("location").value;
    let skills = document.getElementById("skills").value;
    let salary = document.getElementById("salary").value;
    let description = document.getElementById("description").value;

    fetch("http://localhost:8080/api/jobs", {
        method: "POST",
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

        document.getElementById("message").innerText =
            "Job posted successfully!";

    })
    .catch(error => {

        document.getElementById("message").innerText =
            "Failed to post job";

        console.log(error);
    });
}