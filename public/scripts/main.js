
let registerForm = document.getElementById("register-form");
let loginForm = document.getElementById("login-form");
let addOrEditMediaForm = document.getElementById("media-form");

let profileForm = document.getElementById('profile-form');

if(registerForm != null){
    registerForm.addEventListener("submit", registerFormListener);
}
if (loginForm != null){
    loginForm.addEventListener("submit", loginFormListener); 
}

if(addOrEditMediaForm != null){
    addOrEditMediaForm.addEventListener("submit", mediaFormListener);
}

if (profileForm != null) {
    loadProfile()
    profileForm.addEventListener("submit", profileFormListener);
}

if (document.getElementById("dashboard-marker")) {
    loadDashboard();
}

async function loadProfile() {
    const res = await fetch('/user/me');
    const user = await res.json();
    document.getElementById('username').value = user.username;
    document.getElementById('first_name').value = user.first_name;
    document.getElementById('last_name').value = user.last_name;
}

async function profileFormListener(e){
    e.preventDefault();
    const data = {
        username: document.getElementById('username').value,
        first_name: document.getElementById('first_name').value,
        last_name: document.getElementById('last_name').value
    };

    const res = await fetch('/user/update', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });

    const result = await res.json();
    document.getElementById('msg').innerText = result.message || result.error;
}


//document.getElementById("register_form_submit").onclick() = getUserRegistrationFromStuff();

async function registerFormListener(e){
    e.preventDefault();

    let username = document.getElementById("username").value;
    let fname = document.getElementById("fname").value;
    let lname = document.getElementById("lname").value;
    let pwd = document.getElementById("pwd").value;

    let user =  new User(username, fname, lname, pwd);

    console.log(user);


    const res = await fetch('/user/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(user)
    });

    if (res.ok) {
        window.location.href = '/login.html'; 
    } else {
        const data = await res.json();
        document.getElementById('error-msg').innerText = data.message || "Registration failed";
    }

    return user;

}

async function loginFormListener(e){
    e.preventDefault();

    let username = document.getElementById("username").value;
    let pwd = document.getElementById("pwd").value;

    let userCredsForLogin = new UserCredsForLogin(username, pwd);
    console.log(userCredsForLogin);

    const res = await fetch('/user/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userCredsForLogin)
    });

    if (res.ok) {
        window.location.href = '/dashboard.html'; 
    } else {

        if(res){
            const data = await res.json();
        document.getElementById('error-msg').innerText = data.message || "Login failed";
        }
        
    }

    return userCredsForLogin;
}

async function laodMediaForm(){

}


function mediaFormListener(e){
    e.preventDefault();

    

    let title = document.getElementById("title").value;
    let authors = document.getElementById("authors").value;
    let genre = document.getElementById("genre").value;
    let movieOrSeriesSelectedValue = document.querySelector('input[name="is_movie_or_series"]:checked').value;
    let watchStatusSelectedValue = document.querySelector('input[name="watch_status"]:checked').value;
    let starRatingSelectedValue = document.querySelector('input[name="star_rating"]:checked').value;
    let methodOfViewing = document.getElementById("method_of_viewing").value;
    let favQuotes = document.getElementById("fav_qutes").value;
    let reviewOrSummary = document.getElementById("review_textbox").value;

    

    let mediaDetails =  new MediaDetails(
        undefined,
        title, 
        authors, 
        genre, 
        movieOrSeriesSelectedValue, 
        watchStatusSelectedValue, 
        starRatingSelectedValue, 
        methodOfViewing,
        favQuotes,
        reviewOrSummary,
    );

    console.log(mediaDetails);

    return mediaDetails;

}


async function loadDashboard() {
    // 1. Get User Info for the welcome text
    const userRes = await fetch('/user/me');
    if (userRes.status === 401) window.location.href = '/login.html';
    
    const user = await userRes.json();
    document.getElementById('welcome-text').innerText = `Welcome, ${user.first_name}!`;

    // 2. Get Movie List
    const mediaRes = await fetch('/media/all');
    const media = await mediaRes.json();
        
    const listContainer = document.getElementById('media-list');
    listContainer.innerHTML = ''; // Clear existing

    media.forEach(media => {
        const row = `
            <tr>
                <td>${media.title}</td>
                <td>${media.genre}</td>
                <td>${media.personal_rating}</td>
                <td>
                    <a href="movie-form.html?id=${media.review_id}">Edit</a> | 
                    <a href="/media/delete/${media.review_id}" style="color:red">Delete</a>
                </td>
            </tr>`;
        listContainer.innerHTML += row;
    });
}



function MediaDetails(user, title, authors, genre, isMovieOrSeries, watchStatus, starRating, methodOfViewing, favQuotes,reviewOrSummary){
    this.user = user;
    this.title = title;
    this.authors = authors;
    this.genre = genre;
    this.isMovieOrSeries = isMovieOrSeries;
    this.watchStatus = watchStatus;
    this.starRating = starRating;
    this.methodOfViewing = methodOfViewing;
    this.reviewOrSummary = reviewOrSummary;
    this.favQuotes = favQuotes;
}


function User(username, fname, lname, password){
    this.username = username;
    this.first_name = fname;
    this.last_name = lname;
    this.password = password;
}

function UserCredsForLogin(username, pwd){
    this.username = username;
    this.password = pwd;
}
