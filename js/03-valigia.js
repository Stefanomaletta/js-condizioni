// Traccia 03 · La valigia
// La consegna è nel README, alla voce "03 · La valigia".

/*
  STEPS
  1 -mi do una variabile let  di 36 euro
  2 -con un prompt chiedo quanto pesa la valigia in kg
  3 -se pesa più di 23 kg si pga 20 euro in più
  4 stampiamo in console il messaggio finale: Prezzo del biglietto: ... €. (Se la valigia pesava 23 o meno, il prezzo sarà rimasto a 36 da solo!).
*/
// # Fase di preparazione
let prezzoBiglietto = 36;


// # Fase di raccolta dati
const pesoValigia = parseInt(prompt("Quanto pesa la valigia?"));

// # Fase di elaborazione
if (pesoValigia > 23) {
  prezzoBiglietto = prezzoBiglietto + 20;
}




// # Fase di output
console.log(`Prezzo del biglietto: ${prezzoBiglietto} €`)
