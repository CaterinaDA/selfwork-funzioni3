function contaCifre(n) {
    //numero intero positivo
    if (!Number.isInteger(n) || n <= 0) {
        return `Numero non valido`;
    }
    // numero cifre
    if (n <= 9) {
        return `1 cifra`;

    } else if (n <= 99) {
        return `2 cifre`

    }else if (n <= 999) {
        return `3 cifre`
        
    }else if (n <= 9999) {
        return `4 cifre`
        
    }else {
        return `Numero troppo grande`
    }
}

let n = Number(prompt(`Inserisci numero intero positivo (max 9999):`));
let risultato = contaCifre(n);
console.log(risultato);
