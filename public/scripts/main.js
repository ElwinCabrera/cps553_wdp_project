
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
    laodMediaForm()
    addOrEditMediaForm.addEventListener("submit", mediaFormListener);
}

if (profileForm != null) {
    loadProfile()
    profileForm.addEventListener("submit", profileFormListener);
}

if (document.getElementById("dashboard-marker")) {
    loadDashboard();
}








//Profile stuff after login
async function loadProfile() {
    const res = await fetch('/user/me');
    if (res.status === 401 || res.status === 404) window.location.href = '/login.html';

    const user = await res.json();
    document.getElementById('username').value = user.username;
    document.getElementById('first_name').value = user.first_name;
    document.getElementById('last_name').value = user.last_name;
}

async function profileFormListener(e){
    e.preventDefault();
    const userRes = await fetch('/user/me');
    if (userRes.status === 401 || userRes.status === 404) window.location.href = '/login.html';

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
    if(res.ok){
        document.getElementById('success-msg').innerText = result.message || result.msg;
    } else {
        document.getElementById('error-msg').innerText = result.message || result.error;
    }

    
    
}


//document.getElementById("register_form_submit").onclick() = getUserRegistrationFromStuff();

//login and register forms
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
    const urlParams = new URLSearchParams(window.location.search);
    const mediaId = urlParams.get('id');

    if (mediaId) {
        console.log("Editing media ID:", mediaId);
        
        
        const res = await fetch(`/media/find/${mediaId}`);
        const media = await res.json();

       
        document.getElementById('title').value = media.title;
        document.getElementById("authors").value = media.authors;
        document.getElementById('genre').value = media.genre;
        document.getElementById('rating').value = media.personal_rating;
        document.getElementById('is_series').checked = (media.is_series == 1);
        document.getElementById("rating").value = media.personal_rating
        document.getElementById("viewing_method").value = media.viewing_method;
        document.getElementById("fav_quotes").value = media.favorite_quote;
        document.getElementById("review_textbox").value = media.review_or_summary
        

        console.log(media)
        document.getElementById('review_id').value = mediaId;
        
        // document.getElementById('form-title').innerText = "Edit Media";
    } else {
        console.log("Creating a new media");
        // document.getElementById('form-title').innerText = "Add New Media";
    }
}


async function mediaFormListener(e){
    e.preventDefault();

    const userRes = await fetch('/user/me');
    if (userRes.status === 401 || userRes.status === 404) window.location.href = '/login.html';

    
    let mediaId = document.getElementById('review_id').value;
    let title = document.getElementById("title").value;
    let authors = document.getElementById("authors").value;
    let genre = document.getElementById("genre").value;
    let is_series = document.getElementById('is_series').checked ? 1: 0;
    // let watchStatusSelectedValue = document.querySelector('input[name="watch_status"]:checked').value;
    // let starRatingSelectedValue = document.querySelector('input[name="star_rating"]:checked').value;
    let personal_rating = document.getElementById("rating").value
    let viewing_method = document.getElementById("viewing_method").value;
    let favorite_quote = document.getElementById("fav_quotes").value;
    let review_or_summary = document.getElementById("review_textbox").value;


    // const urlParams = new URLSearchParams(window.location.search);
    // let mediaId = urlParams.get('id');
    
    if (mediaId == "") mediaId == undefined;
    let mediaDetails =  new MediaDetails(
        mediaId,
        title, 
        authors, 
        genre, 
        is_series, 
        personal_rating, 
        viewing_method, 
        favorite_quote,
        review_or_summary,
    );

    const res = await fetch('/media/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(mediaDetails)
    });

    if (res.ok) {
        window.location.href = '/dashboard.html'; 
    } else {
        const data = await res.json();
        document.getElementById('error-msg').innerText = data.message || "Login failed";
    }

    console.log(mediaDetails);

    return mediaDetails;

}


async function loadDashboard() {
    // Get User Info for the welcome text
    const userRes = await fetch('/user/me');
    if (userRes.status === 401 || userRes.status === 404) window.location.href = '/login.html';
    
    console.log(userRes);
    const user = await userRes.json();
    console.log(user)
    //document.getElementById('welcome-text').innerText = `Welcome, ${user.first_name}!`;

    // Get Movie List
    const mediaRes = await fetch('/media/all');
    const media = await mediaRes.json();
    console.log(media)
        
    const listContainer = document.getElementById('media-list');
    listContainer.innerHTML = ''; // Clear existing

    media.forEach(media => {
        const row = `
            <tr>
                <td>${media.title}</td>
                <td>${media.genre}</td>
                <td>${media.personal_rating}</td>
                <td>
                    <a href="media_form.html?id=${media.review_id}">Edit</a> | 
                    <a href="/media/delete/${media.review_id}" style="color:red">Delete</a>
                </td>
            </tr>`;
        listContainer.innerHTML += row;
    });
}



function MediaDetails(mediaId, title, authors, genre, is_series, personal_rating, viewing_method, favorite_quote, review_or_summary){
    this.mediaId = mediaId;
    this.title = title;
    this.authors = authors;
    this.genre = genre;
    this.is_series = is_series;
    this.personal_rating = personal_rating;
    this.viewing_method = viewing_method;
    this.favorite_quote = favorite_quote;
    this.review_or_summary = review_or_summary;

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
