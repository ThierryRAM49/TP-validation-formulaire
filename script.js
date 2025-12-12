/*  

TP : Validation de formulaire en JavaScript
Vous allez créer un script JavaScript pour valider un formulaire d'inscription
contenant plusieurs champs. Chaque champ doit respecter des règles
spécifiques avant d'autoriser la soumission.
Le formulaire contient les champs suivants :
1. Nom : Obligatoire, au moins 3 caractères.
2. Prénom : Obligatoire, au moins 2 caractères.
3. Email : Obligatoire, doit être une adresse e-mail valide.
4. Mot de passe : Obligatoire, doit contenir au moins 8 caractères, une
majuscule, une minuscule et un chiffre.
5. Âge : Obligatoire, doit être un nombre entre 18 et 99.
Lorsque l'utilisateur soumet le formulaire, si des règles ne sont pas respectées :

Le formulaire ne doit pas être envoyé grâce à preventDefault().
Des messages d'erreur doivent être affichés sous les champs concernés.
Concepts importants dans cet exercice :
1. preventDefault() :
Cette méthode empêche le comportement par défaut d'un événement,
comme l'envoi d'un formulaire. Elle permet de valider les données avant
de les soumettre.
2. Regex (Expressions régulières) :
Les regex permettent de définir des modèles pour rechercher ou valider
des chaînes de caractères. Par exemple, une regex pour les adresses e-
mails vérifie si la chaîne suit le format texte@domaine.extension.
https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global
_Objects/RegExp/test

*/

// TP : Validation de formulaire en JavaScript

document.getElementById('inscription').addEventListener('submit', function (e) {
  // Réinitialiser les champs dans le formulaire
  clearErrors();
  //
  let isValid = true;

  // Récupérer les valeurs
  const nom = document.getElementById('nom').value.trim();
  const prenom = document.getElementById('prenom').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const age = document.getElementById('age').value;

  // Validation Nom
  if (nom.length < 3) {
    showError('error-nom', 'Le nom doit contenir au moins 3 caractères.');
    isValid = false;
  }

  // Validation Prénom
  if (prenom.length < 2) {
    showError('error-prenom', 'Le prénom doit contenir au moins 2 caractères.');
    isValid = false;
  }

  // Validation Email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    showError('error-email', 'Veuillez entrer une adresse email valide.');
    isValid = false;
  }

  // Validation Mot de passe
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  if (!passwordRegex.test(password)) {
    showError(
      'error-password',
      'Le mot de passe doit contenir au moins 8 caractères, une majuscule, une minuscule et un chiffre.'
    );
    isValid = false;
  }

  // Validation Âge
  const ageNum = parseInt(age, 10);
  if (isNaN(ageNum) || ageNum < 18 || ageNum > 99) {
    showError('error-age', 'L’âge doit être un nombre entre 18 et 99.');
    isValid = false;
  }

  // Si tout n'est pas correct, l'application empêche l’envoi du formulaire.
  if (!isValid) {
    e.preventDefault();
  }
});

// Fonction pour afficher un message d’erreur
function showError(elementId, message) {
  document.getElementById(elementId).textContent = message;

  // Ajouter la classe d'erreur à l'input correspondant
  const inputId = elementId.replace('error-', '');
  const input = document.getElementById(inputId);
  if (input) {
    input.classList.add('input-error');
  }
}

// Fonction pour effacer tous les messages d’erreur
function clearErrors() {
  const errors = document.querySelectorAll('.error');
  errors.forEach((el) => (el.textContent = ''));
  
  // Retirer la classe d'erreur de tous les inputs
  const inputs = document.querySelectorAll('input');
  inputs.forEach((input) => input.classList.remove('input-error'));
}