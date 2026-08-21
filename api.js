async function carregarContratos() {

    const resposta =
        await fetch('./data/contratos.json');

    return await resposta.json();

}

async function carregarLinks() {

    const resposta =
        await fetch('./data/links.json');

    return await resposta.json();

}