//JSnack 1
//L’utente inserisce due numeri in successione, con due prompt.
//Il software stampa il maggiore

// Inserimento numeri da arte dell'utente

// const num1 = parseInt(prompt("Inserisci il primo numero"));

// const num2 = parseInt(prompt("inserisci il secondo numero"));

// Condizione per Output

// if (num1 > num2) {

//     console.log("Il numero maggiore è " + num1);

// } else if (num2 > num1) {

//     console.log("Il numero Maggiore è " + num2);

// } else {

//     console.log("I numeri sono uguali");

// }



/*JSnack 2
 Il software deve chiedere per 5 volte all’utente di inserire un numero. 
 Il programma stampa la somma di tutti i numeri inseriti. 
 Esegui questo programma in due versioni, con il for e con il while (facoltativo)*/

 const listaNumeri= [];

 let somma= 0;

// Inserimento numeri da arte dell'utente

for (let i=0 ; i<5; i++) {

    let numero = parseInt(prompt("Inserisci un numero"))

    somma = somma + numero

    listaNumeri.push(numero)

}

console.log("La lista dei numeri è " + listaNumeri);

console.log(" la somma dei numeri è " + somma);






