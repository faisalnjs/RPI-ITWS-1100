const labs = document.querySelector('#labs .items');
const homeworks = document.querySelector('#homeworks .items');

for (let i = 0; i < 100; i++) {
    fetch(`./lab${String(i).padStart(2, '0')}`)
        .then((response) => {
            if (response.ok) {
                const link = document.createElement('a');
                link.href = `./lab${String(i).padStart(2, '0')}`;
                link.className = 'item';
                link.textContent = `Lab ${String(i)}`;
                labs.appendChild(link);
            }
        });
    fetch(`./hw${String(i).padStart(2, '0')}`)
        .then((response) => {
            if (response.ok) {
                const link = document.createElement('a');
                link.href = `./hw${String(i).padStart(2, '0')}`;
                link.className = 'item';
                link.textContent = `Homework ${String(i)}`;
                homeworks.appendChild(link);
            }
        });
}