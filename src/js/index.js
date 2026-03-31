const personagens = document.querySelectorAll('.personagem');

// verifica se existem personagens antes de rodar
if (personagens.length > 0) {

    personagens.forEach((personagem) => {
        personagem.addEventListener('mouseenter', () => {

            if (window.innerWidth < 450) {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }

            removerSelecaoDoPersonagem();

            personagem.classList.add('selecionado');

            alterarImagemPersonagemSelecionado(personagem);
            alterarNomePersonagemSelecionado(personagem);
            alterarDescricaoPersonagem(personagem);
        });
    });

}

function alterarDescricaoPersonagem(personagem) {
    const descricaoPersonagem = document.getElementById('descricao-personagem');

    if (descricaoPersonagem) {
        descricaoPersonagem.innerText = personagem.getAttribute('data-description') || '';
    }
}

function alterarNomePersonagemSelecionado(personagem) {
    const nomePersonagem = document.getElementById('nome-personagem');

    if (nomePersonagem) {
        nomePersonagem.innerText = personagem.getAttribute('data-name') || '';
    }
}

function alterarImagemPersonagemSelecionado(personagem) {
    const imagemPersonagemGrande = document.querySelector('.personagem-grande');

    if (imagemPersonagemGrande) {
        const idPersonagem = personagem.id;

        if (idPersonagem) {
            imagemPersonagemGrande.src = `./src/imagens/card-${idPersonagem}.png`;
        }
    }
}

function removerSelecaoDoPersonagem() {
    const personagemSelecionado = document.querySelector('.selecionado');

    if (personagemSelecionado) {
        personagemSelecionado.classList.remove('selecionado');
    }
}