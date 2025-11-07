// دالة لتحميل ملفات JSON
async function loadJSON(path) {
    const response = await fetch(path);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return response.json();
}

// About Me
async function loadAboutMe() {
    const data = await loadJSON('starter/data/aboutMeData.json');
    const container = document.getElementById('aboutMe');

    const p = document.createElement('p');
    p.textContent = data.aboutMe;
    container.appendChild(p);

    const div = document.createElement('div');
    div.classList.add('headshotContainer');
    const img = document.createElement('img');
    img.src = data.headshot;
    img.alt = "Headshot";
    div.appendChild(img);
    container.appendChild(div);
}

// Projects
let currentIndex = 0;
let projects = [];

async function loadProjects() {
    projects = await loadJSON('starter/data/projectsData.json');
    const projectList = document.getElementById('projectList');

    projects.forEach((proj, i) => {
        const card = document.createElement('div');
        card.classList.add('projectCard');
        card.id = proj.project_id;
        if (proj.card_image) card.style.backgroundImage = `url('${proj.card_image}')`;

        const h4 = document.createElement('h4');
        h4.textContent = proj.project_name;
        card.appendChild(h4);

        if (proj.short_description) {
            const p = document.createElement('p');
            p.textContent = proj.short_description;
            card.appendChild(p);
        }

        card.addEventListener('click', () => {
            currentIndex = i;
            updateSpotlight();
        });

        projectList.appendChild(card);
    });

    updateSpotlight();
}

// Spotlight
function updateSpotlight() {
    const spotlight = document.getElementById('projectSpotlight');
    const titles = document.getElementById('spotlightTitles');
    const proj = projects[currentIndex];

    if (proj.spotlight_image) spotlight.style.backgroundImage = `url('${proj.spotlight_image}')`;
    titles.innerHTML = `
        <h3>${proj.project_name}</h3>
        <p>${proj.long_description || ''}</p>
        ${proj.url ? `<a href="${proj.url}" target="_blank">Visit Project</a>` : ''}
    `;
}

// Arrows
function setupArrows() {
    document.querySelector('.arrow-left').addEventListener('click', () => {
        currentIndex = (currentIndex - 1 + projects.length) % projects.length;
        updateSpotlight();
    });
    document.querySelector('.arrow-right').addEventListener('click', () => {
        currentIndex = (currentIndex + 1) % projects.length;
        updateSpotlight();
    });
}

// Load all
document.addEventListener('DOMContentLoaded', () => {
    loadAboutMe();
    loadProjects();
    setupArrows();
});
