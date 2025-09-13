const save = document.querySelector('#saveBtn');

const Users = []; // массив всех юзеров


let name = document.querySelector('#name').value.trim;
let email = document.querySelector('#email').value.trim;
let password = document.querySelector('#password').value.trim;


let id = 0;

save.addEventListener('click', (e) => {

    if(!name || !email || !password) {
        console.log('Заполните все поля');
        return;
    }

    const User = { // объект содержащий данные каждого юзера
        id: id++,
        name: document.querySelector('#name').value,
        email: document.querySelector('#email').value,
        password: document.querySelector('#password').value,
    }
    console.log(User);


