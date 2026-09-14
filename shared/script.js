const labs = document.querySelector('#labs .items');
if (labs) for (let i = 0; i < 100; i++) fetch(`./lab${String(i).padStart(2, '0')}`)
    .then((response) => {
        if (response.ok) {
            const link = document.createElement('a');
            link.href = `./lab${String(i).padStart(2, '0')}`;
            link.className = 'item';
            link.textContent = `Lab ${String(i)}`;
            labs.appendChild(link);
        }
    });

const homeworks = document.querySelector('#homeworks .items');
if (homeworks) for (let i = 0; i < 100; i++) fetch(`./hw${String(i).padStart(2, '0')}`)
    .then((response) => {
        if (response.ok) {
            const link = document.createElement('a');
            link.href = `./hw${String(i).padStart(2, '0')}`;
            link.className = 'item';
            link.textContent = `Homework ${String(i)}`;
            homeworks.appendChild(link);
        }
    });

const projects = document.querySelector('#projects .items');
if (projects) for (let i = 0; i < 100; i++) fetch(`./project${String(i).padStart(2, '0')}`)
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
if (classwork) for (let i = 0; i < 100; i++) fetch(`./classwork${String(i).padStart(2, '0')}`)
    .then((response) => {
        if (response.ok) {
            const link = document.createElement('a');
            link.href = `./classwork${String(i).padStart(2, '0')}`;
            link.className = 'item';
            link.textContent = `Classwork ${String(i)}`;
            classwork.appendChild(link);
        }
    });