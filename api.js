async function carregarContratos() {
    const resposta = await fetch('./contratos.json');
    return await resposta.json();
}

async function carregarLinks() {
    const resposta = await fetch('./links.json');
    return await resposta.json();
}
