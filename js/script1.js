//JSnack 1
//L’utente inserisce due numeri in successione, con due prompt.
//Il software stampa il maggiore

// Inserimento numeri da arte dell'utente

const num1 = prompt("Inserisci il primo numero");

const num2 = prompt("inserisci il secondo numero");

// Condizione per Output

if (num1 > num2) {

    console.log("Il numero maggiore è " + num1);

} else if (num2 > num1) {

    console.log("Il numero Maggiore è " + num2);

} else {
    console.log("I numeri sono uguali");
}



