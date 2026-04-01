const personagens = document.querySelectorAll('.personagem');

console.log("JS funcionando");
personagens.forEach((personagem) => {
    personagem.addEventListener('mouseenter', () => {
        console.log(personagem.dataset.description);

        // troca descrição
        const descricao = document.getElementById('descricao-personagem');
        if (descricao) {
            descricao.innerText = personagem.dataset.description;
        }

        // troca nome
        const nome = document.getElementById('nome-personagem');
        if (nome) {
            nome.innerText = personagem.dataset.name;
        }

        // troca imagem
        const imagem = document.querySelector('.personagem-grande');
        if (imagem) {
            imagem.src = `./src/imagens/card-${personagem.id}.png`;
        }

        // troca seleção visual
        const selecionado = document.querySelector('.selecionado');
        if (selecionado) {
            selecionado.classList.remove('selecionado');
        }

        personagem.classList.add('selecionado');
    });
});