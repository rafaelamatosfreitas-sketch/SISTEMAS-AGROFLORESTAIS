function mostrarImpacto() {

    const mensagens = [
        "Os SAFs aumentam a biodiversidade local.",
        "A agrofloresta ajuda a recuperar solos degradados.",
        "Sistemas agroflorestais podem reduzir a necessidade de fertilizantes químicos.",
        "Árvores em SAFs contribuem para o sequestro de carbono.",
        "SAFs favorecem a conservação da água e do solo."
    ];

    let sorteio = Math.floor(Math.random() * mensagens.length);

    document.getElementById("resultado").innerHTML =
        mensagens[sorteio];
}