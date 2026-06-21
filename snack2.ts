export type Dipendente = {
    nome: string;
    cognome: string;
    annoNascita: number;
    sesso: "m" | "f";
    anniDiServizio: number[];
    // BONUS
    readonly emailAziendale: string;
    contratto: "indeterminato" | "determinato" | "freelance";
};

// Test
const dipendente: Dipendente = {
    nome: "Mario",
    cognome: "Rossi",
    annoNascita: 1990,
    sesso: "m",
    anniDiServizio: [2014, 2015, 2017, 2018],
    emailAziendale: "mario.rossi@azienda.it",
    contratto: "indeterminato",
};

console.log(dipendente);
