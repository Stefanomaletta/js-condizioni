// Traccia 04 · Testa o croce
// La consegna è nel README, alla voce "04 · Testa o croce".

/*
  STEPS
  1 - con math random mi cerco il numero
  2 -se minore di 0.5 allora è testa altrimenti  croce
  3 -mostro il risultato con alert
  4 -stampo il numero
*/

// # Fase di preparazione
let risultato = "Croce";



// # Fase di raccolta dati
const numero = Math.random();

// # Fase di elaborazione

if (numero < 0.5) {
  risultato = "Testa";
}

// # Fase di output
console.log(numero);
alert(risultato);
