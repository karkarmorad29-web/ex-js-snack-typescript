async function elaboraDato(dato: unknown): Promise<void> {
    if (dato === null) {
        console.log("Il dato è vuoto");
        return;
    }

    if (typeof dato === "string") {
        console.log(dato.toUpperCase());
        return;
    }

    if (typeof dato === "number") {
        console.log(dato * 2);
        return;
    }

    if (typeof dato === "boolean") {
        console.log(dato ? "Sì" : "No");
        return;
    }

    if (Array.isArray(dato)) {
        console.log(dato.length);
        return;
    }

    if (dato instanceof Promise) {
        const risultato = await dato;
        console.log(risultato);
        return;
    }

    console.log("Tipo non supportato");
}

// Test
elaboraDato("ciao");                            // CIAO
elaboraDato(21);                                // 42
elaboraDato(true);                              // Sì
elaboraDato(false);                             // No
elaboraDato(null);                              // Il dato è vuoto
elaboraDato([1, 2, 3, 4]);                      // 4
elaboraDato(Promise.resolve("promise ok"));     // promise ok
elaboraDato({ chiave: "valore" });              // Tipo non supportato
