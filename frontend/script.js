const API = 'http://localhost:5000';

async function signup() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    const response = await fetch(API + '/signup', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, email, password })
    });

    const data = await response.text();
    alert(data);
    window.location = 'login.html';
}

async function login() {

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    const response = await fetch(API + '/login', {

        method: 'POST',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify({
            email,
            password
        })

    });

    const data = await response.json();

    if(data.success) {

        localStorage.setItem('user', JSON.stringify(data.user));

        alert('Login Successful');

        window.location = 'dashboard.html';

    }
    else {

        alert(data.message);

    }

}

async function createTrip() {
    const user = JSON.parse(localStorage.getItem('user'));

    const trip_name = document.getElementById('trip_name').value;
    const start_date = document.getElementById('start_date').value;
    const end_date = document.getElementById('end_date').value;
    const description = document.getElementById('description').value;
    const budget = document.getElementById('budget').value;

    const response = await fetch(API + '/create-trip', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            user_id: user.id,
            trip_name,
            start_date,
            end_date,
            description,
            budget
        })
    });

    const data = await response.text();
    alert(data);
}