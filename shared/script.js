const currentURL = window.location.href;
const currentPath = window.location.pathname;
for (const link of document.querySelectorAll('a.item')) {
    if ((link.href === currentURL) || (link.pathname === currentPath)) {
        link.classList.add('active');
        break;
    }
};

(async function() {
    const labs = document.querySelector('#labs .items');
    if (labs) for (const labPath of ['lab01', 'lab02', 'lab03', 'lab03b', 'lab04', 'lab05', 'lab06', 'lab07', 'lab08', 'lab09', 'lab10']) await fetch(`./${labPath}`)
        .then((response) => {
            if (response.ok) {
                const link = document.createElement('a');
                link.href = `./${labPath}`;
                link.className = 'item';
                link.textContent = labPath.replace('lab', 'Lab ');
                if (link.textContent[4] === '0') link.textContent = link.textContent.slice(0, 4) + link.textContent.slice(5);
                labs.appendChild(link);
            }
        });

    const homework = document.querySelector('#homework .items');
    if (homework) for (let i = 0; i < 100; i++) await fetch(`./hw${String(i).padStart(2, '0')}`)
        .then((response) => {
            if (response.ok) {
                const link = document.createElement('a');
                link.href = `./hw${String(i).padStart(2, '0')}`;
                link.className = 'item';
                link.textContent = `Homework ${String(i)}`;
                homework.appendChild(link);
            }
        });

    const projects = document.querySelector('#projects .items');
    if (projects) for (let i = 0; i < 100; i++) await fetch(`./project${String(i).padStart(2, '0')}`)
        .then((response) => {
            if (response.ok) {
                const link = document.createElement('a');
                link.href = `./project${String(i).padStart(2, '0')}`;
                link.className = 'item';
                link.textContent = `Project ${String(i)}`;
                projects.appendChild(link);
            }
        });

    const classwork = document.querySelector('#classwork .items');
    if (classwork) for (let i = 0; i < 100; i++) await fetch(`./classwork${String(i).padStart(2, '0')}`)
        .then((response) => {
            if (response.ok) {
                const link = document.createElement('a');
                link.href = `./classwork${String(i).padStart(2, '0')}`;
                link.className = 'item';
                link.textContent = `Classwork ${String(i)}`;
                classwork.appendChild(link);
            }
        });
})();

document.querySelectorAll('[data-grab-md]').forEach(async group => {
    const readmeContents = await fetch(`${window.location.href}/${group.dataset.grabMd}`).then(response => response.text());
    group.innerHTML = marked.parse(readmeContents.replaceAll('\n', '\n\n').replaceAll('```', '<code>'));
    group.querySelectorAll('*:empty').forEach(empty => {
        empty.remove();
    });
    group.querySelectorAll('a').forEach(link => {
        if (link.hostname !== window.location.hostname) {
            link.classList.add('external');
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
        }
    });
});