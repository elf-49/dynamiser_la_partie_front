

//alert("hello world");
const mailInput = document.getElementById("EmailInput");
const passwordInput = document.getElementById("PasswordInput");
const btnSignin = document.getElementById("btnSignin");

btnSignin.addEventListener("click", checkCredentials);

function checkCredentials() {
    // ici il faudra appeler l'API pour vérifier les credentials en BDD
    if(mailInput.value == "test@mail.com") {
        alert("vous etes connecté");
    }
    else {
       alert("la connexion a échoué, veuillez vérifier vos identifiants");
    }
}
/*
const mailInput = document.getElementById("EmailInput");
const passwordInput = document.getElementById("PasswordInput");
const btnSignin = document.getElementById("btnSignin");


function checkCredentials() {
    // ici il faudra appeler l'API pour vérifier les credentials en BDD
    if(mailInput.value == "test@mail.com" && passwordInput.value == "123") {
        alert("vous etes connecté");
        window.location.replace("/");
        //redirection vers la page d'accueil
    }
    else {
        mailInput.classList.add("is-invalid");
        passwordInput.classList.add("is-invalid");
    }
}

btnSignin.addEventListener("click", checkCredentials);
*/
    