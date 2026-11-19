const currentURL = window.location.href;
const currentPath = window.location.pathname;
for (const link of document.querySelectorAll('a.item')) {
    if ((link.href === currentURL) || (link.pathname === currentPath)) {
        link.classList.add('active');
        break;
    }
};

(async function () {
    const labs = document.querySelector('#labs .items');
    if (labs) for (const labPath of ['lab01', 'lab02', 'lab03', 'lab03b', 'lab04', 'lab05', 'lab06', 'lab07', 'lab08', 'lab09', 'lab10']) {
        try {
            const response = await fetch(`./${labPath}`, {
                credentials: "omit"
            });
            const readmeResponse = await fetch(`./${labPath}/README.md`, {
                credentials: "omit"
            });
            let secure = false;
            if (!response.ok || !readmeResponse.ok) secure = true;
            const readmeContent = readmeResponse.ok ? await readmeResponse.text() : '';
            const readmeLines = readmeContent.split(/\r?\n/).map(line => line.trim());
            const hasReadmeTitleAndDescription = !secure && Boolean(readmeLines[2] && readmeLines[2].trim() && readmeLines[3] && readmeLines[3].trim());
            console.log(`Lab ${labPath}: secure=${secure}, hasReadmeTitleAndDescription=${hasReadmeTitleAndDescription}`);
            const title = hasReadmeTitleAndDescription ? readmeLines[2].trim() : labPath.replace(/^lab/, 'Lab ').replace(/^Lab 0+(?=\d)/, 'Lab ');
            const description = hasReadmeTitleAndDescription ? readmeLines[3].trim() : 'Lab materials and project work.';
            const link = document.createElement('a');
            link.href = `./${labPath}`;
            link.classList = 'item card';
            const number = document.createElement('span');
            number.classList = 'lab-number';
            number.textContent = `Lab ${labPath.replace(/^lab/, '').replace(/^0+/, '')}`;
            const heading = document.createElement('h3');
            heading.classList = 'lab-title';
            heading.textContent = `${title}${secure ? ' 🔒' : ''}`;
            const summary = document.createElement('p');
            summary.classList = 'lab-description';
            summary.textContent = description;
            link.append(number, heading, summary);
            labs.appendChild(link);
        } catch (error) {
            console.error(`Error fetching lab ${labPath}:`, error);
        }
    }

    // const homework = document.querySelector('#homework .items');
    // if (homework) for (let i = 0; i < 100; i++) await fetch(`./hw${String(i).padStart(2, '0')}`)
    //     .then((response) => {
    //         if (response.ok) {
    //             const link = document.createElement('a');
    //             link.href = `./hw${String(i).padStart(2, '0')}`;
    //             link.classList = 'item';
    //             link.textContent = `Homework ${String(i)}`;
    //             homework.appendChild(link);
    //         }
    //     });

    const projects = document.querySelector('#projects .items');
    if (projects) for (let i = 0; i < 100; i++) await fetch(`./project${String(i).padStart(2, '0')}`)
        .then((response) => {
            if (response.ok) {
                const link = document.createElement('a');
                link.href = `./project${String(i).padStart(2, '0')}`;
                link.classList = 'item';
                link.textContent = `Project ${String(i)}`;
                projects.appendChild(link);
            }
        });

    // const classwork = document.querySelector('#classwork .items');
    // if (classwork) for (let i = 0; i < 100; i++) await fetch(`./classwork${String(i).padStart(2, '0')}`)
    //     .then((response) => {
    //         if (response.ok) {
    //             const link = document.createElement('a');
    //             link.href = `./classwork${String(i).padStart(2, '0')}`;
    //             link.classList = 'item';
    //             link.textContent = `Classwork ${String(i)}`;
    //             classwork.appendChild(link);
    //         }
    //     });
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