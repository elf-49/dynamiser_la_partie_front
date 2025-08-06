import Route from "./Route.js";
//Définir ici vos routes
export const allRoutes = [
    new Route("/", "Accueil", "/pages/home.html"),
    // ajout d'une autre page html et un fichier js

    new Route("/signin", "Signin", "/pages/signin.html"),

    new Route("/covoiturages", "Covoiturages", "/pages/covoiturages.html"),
    new Route("/connexion", "Connexion", "/pages/connexion.html"),
    new Route("/contacts", "Contact", "/pages/contacts.html"),

];
//Le titre s'affiche comme ceci : Route.titre - websitename
export const websiteName = "ECORIDE";