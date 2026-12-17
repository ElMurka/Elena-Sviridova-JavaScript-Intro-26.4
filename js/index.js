const body = document.querySelector("body");

const footer = document.createElement("footer");
body.appendChild(footer);

const today = new Date();
const thisYear = today.getFullYear();

const copyright = document.createElement("p");

copyright.innerHTML = `© ${thisYear} Elena Sviridova. All rights reserved.`;

footer.appendChild(copyright);

const socialLinks = document.createElement("div");
socialLinks.classList.add("social-links");

socialLinks.innerHTML = `
    <a href="https://github.com/ElMurka" target="_blank" rel="noopener noreferrer">
        <img src="https://cdn.simpleicons.org/github/7c349b" alt="GitHub">
    </a>

    <a href="https://www.linkedin.com/in/elenasviridova/" 
       target="_blank" 
       rel="noopener noreferrer"
       class="linkedin-link">
        <span class="linkedin-icon">in</span>
        LinkedIn
    </a>

    <a href="mailto:sviridovaoffice@gmail.com">Email</a>
`;



footer.appendChild(socialLinks);


const skills = ["JavaScript", "HTML", "CSS", "GitHub", "Adobe Photoshop"];

const skillsSection = document.querySelector("#skills");

const skillsList = skillsSection.querySelector("ul");

for (let i = 0; i < skills.length; i++) {
    const skill = document.createElement("li");
    skill.innerText = skills[i];
    skillsList.appendChild(skill);
}

// Message Form
const messageForm = document.querySelector('form[name="leave_message"]');

messageForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const usersName = event.target.usersName.value;
    const usersEmail = event.target.usersEmail.value;
    const usersMessage = event.target.usersMessage.value;
    
    console.log(usersName, usersEmail, usersMessage);

    const messageSection = document.querySelector("#messages");
    const messageList = messageSection.querySelector("ul");

    const newMessage = document.createElement("li");

    newMessage.innerHTML = `<a href="mailto:${usersEmail}">${usersName}</a>: <span>${usersMessage}</span>`;

    const removeButton = document.createElement("button");
    removeButton.innerText = "remove";
    removeButton.setAttribute("type", "button");

    removeButton.addEventListener("click", function() {
        const entry = removeButton.parentNode;
        entry.remove();
    });

    newMessage.appendChild(removeButton);

    messageList.appendChild(newMessage);

    event.target.reset();
});



// Fetch GitHub Repositories
fetch("https://api.github.com/users/ElMurka/repos")
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        let repositories = data;
        console.log(repositories);

        const projectSection = document.querySelector("#projects");
        const projectList = projectSection.querySelector("ul");

        for (let i = 0; i < repositories.length; i++) {
            const project = document.createElement("li");
            project.innerText = repositories[i].name;
            projectList.appendChild(project);
        }
    })
    .catch(function(error) {
        console.log("Error fetching repositories:", error);
    });

