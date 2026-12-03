// Traccia 06 · Il login
// La consegna è nel README, alla voce "06 · Il login".

/*
  STEPS
  1 -mi chiedo con un prompt  usurname e un altro per paasword
  2 -mi creo una variabile con le credenziali errate
  3 - controllo con if se username è admin e password è1234
  4 -con alert se sono errati mostro credenziali errate errata
*/

// # Fase di preparazione
const usernameCorretto = "admin";
const passwordCorretta = "1234";
let messaggio = "Credenziali errate";

// # Fase di raccolta dati
const usernameUtente = prompt("inserisci username");
const passwordUtente = prompt("inserisci la tua password: ");



// # Fase di elaborazione  
if (usernameUtente === usernameCorretto && passwordUtente === passwordCorretta) {
  messaggio = "Login effettuato";
}

// # Fase di output
alert(messaggio);


