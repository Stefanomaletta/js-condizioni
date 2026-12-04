// Traccia 10 · Il bancomat
// La consegna è nel README, alla voce "10 · Il bancomat".

/*
  STEPS
  1 -chiedo il saldo e quanto vouoi prelevare
  2 -controllo se  l'importo maggiore di 0 ed è valido
  3 -se valido, con un if annidato dentro controllo se il saldo basta 
  4 -con alert stampo il messaggio
*/

// # Fase di preparazione
let messaggio = ""

// # Fase di raccolta dati
const saldo = Number(prompt("Inserisci il saldo"));
const prelievo = Number(prompt("Quanto vuoi prelevare?"));

// # Fase di elaborazione
if (isNaN(prelievo) || prelievo <= 0) {
  messaggio = "Importo non valido";
} else {
  if (prelievo <= saldo) {
    const nuovoSaldo = saldo - prelievo;

    messaggio = `Prelievo effettuato. Nuovo saldo: ${nuovoSaldo}`;
  } else {
    messaggio = "Saldo insufficiente";
  }
}

// # Fase di output
alert(messaggio)

