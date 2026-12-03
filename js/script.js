const themeToggle = document.querySelector('#theme-toggle');

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
});

const projects = [
    {
        "title": "Projet 1",
        "description": "Cet description est simple pour le projet 1",
        "lien": "/projet1.html"
    },
    {
        "title": "Projet 2",
        "description": "Cet description est simple pour le projet 2",
        "lien": "/projet2.html"
    },
    {
        "title": "Projet 3",
        "description": "Cet description est simple pour le projet 3",
        "lien": "/projet3.html"
    },
    {
        "title": "Projet 4",
        "description": "Cet description est simple pour le projet 4",
        "lien": "/projet4.html"
    },
    {
        "title": "Projet 5",
        "description": "Cet description est simple pour le projet 5",
        "lien": "/projet5.html"
    }
]

const projectsCont = document.querySelector('#projects');

const ChargerProjets = (projects) => {

    const my_projects = document.querySelector('#my-projects');
    my_projects.textContent = `My Projects (${projects.length})`;

    for(const projet of projects){
        const article = document.createElement("article");
        const title = document.createElement("h3");
        const description = document.createElement("p");
        const lien = document.createElement("a");

        title.textContent = projet.title;
        description.textContent = projet.description;
        lien.textContent = "voir le projet";
        lien.href = projet.lien;

        article.appendChild(title);
        article.appendChild(description);
        article.appendChild(lien);

        projectsCont.appendChild(article);
    };
}

ChargerProjets(projects);

const quotesCont = document.querySelector('#quotes');

const ChargerQuotes = async () => {
    const resp = await fetch("https://randomapi.dev/api/quotes");
    const results = await resp.json();

    for(const quote of results.data) {
        const quoteP = document.createElement('p');
        quoteP.textContent = quote.text;

        quotesCont.appendChild(quoteP);
    }
}

ChargerQuotes();