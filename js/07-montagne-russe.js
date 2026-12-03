// Traccia 07 · Le montagne russe
// La consegna è nel README, alla voce "07 · Le montagne russe".

/*
  STEPS
  1 - mi creo 2 costanti di limite minimo di altezza 140 cm e almeno 14 anni i età
  2 -chiedo l ' alteezza e età
  3 -controllo prima se i dati non sono validi con isNan e || 
  4 -controllo se puoi salire con &&
*/

// # Fase di preparazione
const altezzaMinima = 140;
const etaMinima = 14;
let messaggio = "Mi dispiace, non puoi salire";

// # Fase di raccolta dati
const altezzaUtente = parseInt(prompt("inserisci la tua altezza in cm"));
const etaUtente = parseInt(prompt("inserisci la tua età"));


// # Fase di elaborazione
if (isNaN(altezzaUtente) || isNaN(etaUtente)) {
  messaggio = "Dati non validi";
}
else if (altezzaUtente >= altezzaMinima && etaUtente >= etaMinima) {
  messaggio = "Puoi salire!";
}


// # Fase di output
alert(messaggio)

