
const githubInfo = document.querySelector("#github-info");

const profileButton = document.querySelector("#profile-button");
const reposButton = document.querySelector("#repos-button");

// First endpoint: GitHub Profile
profileButton.addEventListener("click", function() {

    githubInfo.innerHTML = "<p>Loading profile...</p>";

    fetch("https://api.github.com/users/ElMurka")
        .then(function(response) {
            if (!response.ok) {
                throw new Error("Could not fetch GitHub profile");
            }

            return response.json();
        })
        .then(function(data) {
            githubInfo.innerHTML = `
                <h3>${data.name || data.login}</h3>
                <p>Username: ${data.login}</p>
                <p>Public repositories: ${data.public_repos}</p>
                <p>Followers: ${data.followers}</p>
                <p>Following: ${data.following}</p>
                <p>
                    <a href="${data.html_url}" target="_blank"
                    rel="noopener noreferrer">
                        Visit My GitHub Profile
                    </a>
                </p>
            `;
        })
        .catch(function(error) {
            githubInfo.innerText = "Error loading profile.";
            console.log(error);
        });
});


// Second endpoint: GitHub Repositories
reposButton.addEventListener("click", function() {

    githubInfo.innerHTML = "<p>Loading repositories...</p>";

    fetch("https://api.github.com/users/ElMurka/repos")
        .then(function(response) {
            if (!response.ok) {
                throw new Error("Could not fetch repositories");
            }

            return response.json();
        })
        .then(function(data) {
            githubInfo.innerHTML = "<h3>My Repositories</h3>";

            const repoList = document.createElement("ul");

            for (let i = 0; i < data.length; i++) {
                const repo = document.createElement("li");

                const repoLink = document.createElement("a");
                repoLink.href = data[i].html_url;
                repoLink.target = "_blank";
                repoLink.rel = "noopener noreferrer";
                repoLink.innerText = data[i].name;

                repo.appendChild(repoLink);
                repoList.appendChild(repo);
            }

            githubInfo.appendChild(repoList);
        })
        .catch(function(error) {
            githubInfo.innerText = "Error loading repositories.";
            console.log(error);
        });
});

// Load profile by default
profileButton.click();
