// Traccia 05 · Che giorno è?
// La consegna è nel README, alla voce "05 · Che giorno è?".

/*
  STEPS
  1 -mi prendo con il prompt il giorno che è oggi
  2 -con un if mi creo la variabile che se è sabato o domenica mi risponde con alert buon week end
  3 -altrimenti qua mi stampo con else nei restanti giorni buon lavoro
  4 -stampo il messaggio
*/

// # Fase di preparazione
let messaggio = 'Buon lavoro';
// # Fase di raccolta dati
const giorno = prompt("che giorno è oggi ?");

// # Fase di elaborazione
if (giorno === 'sabato' || giorno === 'domenica') {
  messaggio = 'Buon weekend!';

}


// # Fase di output
alert(messaggio);
