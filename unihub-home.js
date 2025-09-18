//NAVIGATION TO LOGIN SECTION FROM NAVBAR

let navLogInButton = document.getElementById("nav-login");
let sectionLogIn = document.getElementById('sectionLogIn');
let sectionHome = document.getElementById('sectionHome');
let sectionAbout = document.getElementById('sectionAbout');
let sectionSignUp = document.getElementById('sectionSignUp');
let sectionContact = document.getElementById('sectionContact');
let sectionClubs = document.getElementById('sectionClubs');
console.log(sectionClubs);

function displaySignUpSection(){
    sectionAbout.style.display = "none";
    sectionHome.style.display = "none";
    sectionLogIn.style.display = "none";
    sectionSignUp.style.display = "block";
    sectionClubs.style.display = "none";
    sectionContact.style.display = "none";
};

function displayLogInSection(){
    sectionLogIn.style.display = "block";
    sectionHome.style.display = "none";
    sectionAbout.style.display = "none";
    sectionSignUp.style.display = "none";
    sectionContact.style.display = "none";
    sectionClubs.style.display = "none";
};

function displayHomeSection(){
    sectionLogIn.style.display = "none";
    sectionHome.style.display = "block";
    sectionAbout.style.display = "none";
    sectionSignUp.style.display = "none";
    sectionContact.style.display = "none";
    sectionClubs.style.display = "none";
};

function displayAboutSection(){
    sectionAbout.style.display = "block";
    sectionHome.style.display = "none";
    sectionLogIn.style.display = "none";
    sectionSignUp.style.display = "none";
    sectionContact.style.display = "none";
    sectionClubs.style.display = "none";
};

function displayContactSection(){
    sectionAbout.style.display = "none";
    sectionHome.style.display = "none";
    sectionLogIn.style.display = "none";
    sectionSignUp.style.display = "none";
    sectionContact.style.display = "block";
    sectionClubs.style.display = "none";
};

function displayClubsSection(){
    sectionClubs.style.display = "block";
    sectionAbout.style.display = "none";
    sectionHome.style.display = "none";
    sectionLogIn.style.display = "none";
    sectionSignUp.style.display = "none";
    sectionContact.style.display = "none";
};

navLogInButton.onclick = function(){
    displayLogInSection();
}

//NAVIGATION TO LOGIN SECTION FROM HOME PAGE
let homePageLogin = document.getElementById("home-page-login");
homePageLogin.onclick = function(){
    displayLogInSection();
}

//NAVIGATION FROM LOGIN SECTION TO HOME PAGE
let loginSectionBackButton = document.getElementById("login-back-Button");

loginSectionBackButton.onclick = function(){
    displayHomeSection();
}

window.onload = function() {
    displayHomeSection();
};

// NAVIGATION TO HOME SECTION FROM NAVBAR
let navHome = document.getElementById("nav-home");

navHome.onclick = function() {
    displayHomeSection();
};

// NAVIGATION TO ABOUT SECTION FROM NAVBAR
let navAbout = document.getElementById("nav-about");

navAbout.onclick = function(){
    displayAboutSection();
};

// NAVIGATION TO SIGN UP SECTION FROM NAVBAR
let navSignUpButton = document.getElementById("nav-signup");

navSignUpButton.onclick = function(){
    displaySignUpSection();
}

//NAVIGATION TO SIGN UP SECTION FROM HOME SECTION

let homeSignUpButton = document.getElementById("home-page-signup");

homeSignUpButton.onclick = function(){
    displaySignUpSection();
}

// NAVIGATION TO HOME SECTION FROM SIGNUP SECTION

let signupSectionBackButton = document.getElementById("signup-back-Button");


signupSectionBackButton.onclick = function(){
    displayHomeSection();
}

let signuplink = document.getElementById("signup-link");

signuplink.onclick = function(){
    displaySignUpSection();
}

/*NAVIGATION TO CONTACT SECTION FROM NAVBAR*/
let navContact = document.getElementById('nav-contact');

navContact.onclick = function(){
    displayContactSection();
}

/*NAVIGATION TO CLUBS SECTION FROM NAVBAR*/

let navClubs = document.getElementById('nav-clubs');

navClubs.onclick = function(){
    displayClubsSection();
};

/*Contact Section Redirect From About*/
let contactRedirectFromAbout = document.getElementById("contactRedirectFromAbout");

contactRedirectFromAbout.onclick = function(){
    displayContactSection();
};


function loadClubs() {
    fetch('http://localhost:5000/api/clubs')
        .then(res => res.json())
        .then(clubs => {
            const container = document.querySelector('.clubs-cards-container');
            container.innerHTML = '';
            clubs.forEach(club => {
                const card = document.createElement('div');
                card.className = 'club-card';
                card.innerHTML = `
                    <div class="club-card-image-container" style="background-image: url('${club.imageUrl}')"></div>
                    <h1 class="club-name"><a href="#">${club.name}</a></h1>
                `;
                container.appendChild(card);
            });
        })
        .catch(err => console.error('Failed to load clubs:', err));
}


