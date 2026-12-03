// Traccia 08 · Il parcheggio
// La consegna è nel README, alla voce "08 · Il parcheggio".

/*
  STEPS
  1 -mi creo una costante peril parcheggio che costa 5€, 10 se supera le 2 ore e 15  se supera le 5 ore
  2 -chiedo all utente quante ore resta l'auto
  3 -controllo gli scaglioni dal piu' piccolo al piu grande
  4 -verifico con console log
*/

// # Fase di preparazione
let messaggio = "";

// # Fase di raccolta dati
const ore = parseInt(prompt("Quante ore devi lasciare l'auto"));


// # Fase di elaborazione
if (isNaN(ore) || ore < 1) {
  messaggio = "Scrivi il numero di ore";
} else if (ore <= 2) {
  messaggio = "Da pagare: 5 €";
} else if (ore <= 5) {
  messaggio = "Da pagare: 10 €";
} else {
  messaggio = "Da pagare: 15 €";
}


// # Fase di output
console.log(messaggio);

