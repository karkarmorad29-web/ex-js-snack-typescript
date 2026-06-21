import { Dipendente } from "./snack2";

type Developer = Dipendente & {
    livelloEsperienza: "Junior" | "Mid" | "Senior";
    linguaggi?: string[];
    certificazioni: string[];
};

type ProjectManager = Dipendente & {
    teamSize: number | null;
    budgetGestito?: number;
    stakeholderPrincipali: string[];
};

// BONUS
type Team = {
    nome: string;
    progettoAttuale: string | null;
    budget: number;
    membri: [ProjectManager, ...Developer[]];
};

// Test
const dev1: Developer = {
    nome: "Laura",
    cognome: "Bianchi",
    annoNascita: 1995,
    sesso: "f",
    anniDiServizio: [2020, 2021, 2022],
    emailAziendale: "laura.bianchi@azienda.it",
    contratto: "indeterminato",
    livelloEsperienza: "Mid",
    linguaggi: ["TypeScript", "React"],
    certificazioni: ["AWS Certified Developer"],
};

const pm: ProjectManager = {
    nome: "Carlo",
    cognome: "Verdi",
    annoNascita: 1985,
    sesso: "m",
    anniDiServizio: [2010, 2011, 2012, 2013],
    emailAziendale: "carlo.verdi@azienda.it",
    contratto: "indeterminato",
    teamSize: 5,
    budgetGestito: 150000,
    stakeholderPrincipali: ["Acme Corp", "Beta Srl"],
};

const team: Team = {
    nome: "Team Alpha",
    progettoAttuale: "Progetto Phoenix",
    budget: 200000,
    membri: [pm, dev1],
};

console.log(team);
