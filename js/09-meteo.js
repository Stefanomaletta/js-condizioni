// Traccia 09 · Come mi vesto?
// La consegna è nel README, alla voce "09 · Come mi vesto?".

/*
  STEPS
  1 -mi creo una variabile di 15 gradi  e una di pioggia
  2 -cjiedo con un prompt se piove 
  3 -verifico la temperatura se non ha il numero  con if annidati se piove e fa freddo altrimenti rispondo con scaglioni
  4 -con alert lascio il messaggio
*/

// # Fase di preparazione
let messaggio = ""


// # Fase di raccolta dati
const temperatura = parseInt(prompt("Inserisci la temperatura esterna:"));


// # Fase di elaborazione
if (isNaN(temperatura)) {
  messaggio = "Scrivi la temperatura";
} else if (temperatura < 15) {
  const piove = prompt("Piove? Rispondi si o no:");

  if (piove === "si") {
    messaggio = "Metti l'impermeabile";
  } else {
    messaggio = "Metti la giacca";
  }

} else {

  messaggio = "Vai leggero"
}

// # Fase di output
alert(messaggio);

