// Читаем сведения о студенте, программе и сотрудниках из файла.
fetch("./data/program.json")
    .then(response => response.json())
    .then(data => {
        const student = data.student;
        document.querySelector("#student-name").textContent = student.name;
        document.querySelector("#student-description").textContent = student.description;
        document.querySelector("#student-photo").src = student.photo;
        document.querySelector("#student-photo").alt = student.photoAlt;
        document.querySelector("#student-email").textContent = student.email;
        document.querySelector("#student-email").href = "mailto:" + student.email;
        document.querySelector("#student-demo").hidden = !student.isDemo;
        document.querySelector("#student-works").innerHTML = student.works.map(work =>
            `<a href="${work.url}" target="_blank" rel="noopener noreferrer">${work.title}</a>`
        ).join("");

        const program = data.program;
        document.querySelector("#program-title").textContent = program.name;
        document.querySelector("#program-description").textContent = program.description;
        document.querySelector("#program-details").textContent = program.school + ". " + program.degree;
        document.querySelector("#program-skills").textContent = "Что изучают: " + program.skills.join(", ") + ".";
        document.querySelector("#program-link").href = program.url;

        // #people-list — parent, каждый div.child — карточка сотрудника.
        // map создает карточки, join соединяет их.
        document.querySelector("#people-list").innerHTML = data.people.map(person => `
            <div class="child">
                <article class="card person-card">
                    <div class="card-body">
                        <p class="note">${person.role}</p>
                        <img class="person-photo" src="${person.photo}" alt="${person.name}" width="120" height="140">
                        <h4>${person.name}</h4>
                        <p><a href="mailto:${person.email}">${person.email}</a></p>
                        <a href="${person.url}" target="_blank" rel="noopener noreferrer">Страница на сайте ВШЭ</a>
                    </div>
                </article>
            </div>
        `).join("");
    })
    .catch(() => {
        document.querySelector("#student-name").textContent = "Не удалось загрузить данные.";
        document.querySelector("#people-list").textContent =
            "Откройте сайт через Live Server, как описано в README.txt.";
    });
