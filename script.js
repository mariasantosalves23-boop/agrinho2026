const plateList = document.getElementById('plate-list');
const message = document.getElementById('message');

document.querySelectorAll('.food-options button').forEach(button => {
    button.addEventListener('click', () => {
        const type = button.getAttribute('data-type');
        const li = document.createElement('li');
        li.textContent = button.textContent;
        plateList.appendChild(li);

        if (type === 'ultraprocessado') {
            message.textContent = 'Cuidado! Muitos ultraprocessados não fazem bem para a saúde!';
        } else {
            message.textContent = '';
        }
    });
});