console.log("Portfolio Loaded");

/* CONTACT FORM */

const form = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function(e){

    e.preventDefault();

    successMessage.textContent =
    "Thank you! Your message has been sent successfully.";

    form.reset();
});


/* GITHUB PROJECTS */

const projectsContainer = document.getElementById("projectsContainer");

fetch("https://api.github.com/users/Nigusohm/repos")
  .then(response => response.json())
  .then(data => {

    // sort newest first
    data.sort((a, b) =>
      new Date(b.created_at) - new Date(a.created_at)
    );

    data.forEach(repo => {

      const projectCard = document.createElement("div");
      projectCard.classList.add("project");

      projectCard.innerHTML = `
        <h3>${repo.name}</h3>

        <p>
          ${repo.description || "No description available."}
        </p>

        <a href="${repo.html_url}" target="_blank">
          View Project
        </a>
      `;

      projectsContainer.appendChild(projectCard);

    });

  })
  .catch(error => {

    projectsContainer.innerHTML =
    "<p>Failed to load projects.</p>";

    console.error(error);

  });