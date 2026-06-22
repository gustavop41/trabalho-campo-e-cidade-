// Objeto com as informações do trabalho e os nomes das suas imagens
const dadosTrabalho = {
    campo: {
        titulo: "O Espaço Rural (Campo)",
        texto: "O campo é caracterizado por uma menor densidade demográfica e pela predominância de elementos naturais. Suas principais atividades econômicas pertencem ao setor primário, como a agricultura, a pecuária e o extrativismo.",
        pontos: [
            "Ritmo de vida mais tranquilo ligado aos ciclos da natureza.",
            "Menor índice de poluição atmosférica e visual.",
            "Relações sociais mais próximas e comunitárias.",
            "Paisagens dominadas por plantações, pastagens e áreas verdes."
        ],
        imagemHtml: '<img src="campo.jpeg" alt="Imagem do Campo" width="500">'
    },
    cidade: {
        titulo: "O Espaço Urbano (Cidade)",
        texto: "A cidade concentra a maior parte da população mundial e é marcada por uma paisagem modificada pelo homem. É o centro das atividades industriais, comerciais e de serviços.",
        pontos: [
            "Ritmo de vida acelerado e intenso tráfego de veículos.",
            "Grande infraestrutura de transporte, saúde e educação.",
            "Diversidade cultural e ampla oferta de lazer.",
            "Desafios urbanos como poluição e desigualdade social."
        ],
        imagemHtml: '<img src="cidade.webp" alt="Imagem da Cidade" width="500">'
    },
    conexao: {
        titulo: "A Interdependência entre Campo e Cidade",
        texto: "Embora pareçam opostos, o campo e a cidade são profundamente conectados e dependem um do outro.",
        pontos: [
            "O campo produz os alimentos e as matérias-primas para as indústrias da cidade.",
            "A cidade desenvolve tecnologias, adubos e maquinários que o campo utiliza.",
            "A troca de serviços e produtos mantém a economia de ambos funcionando."
        ],
        // Na conexão, mostramos as duas imagens juntas
        imagemHtml: '<img src="campo.jpeg" alt="Imagem do Campo" width="350"> <img src="cidade.webp" alt="Imagem da Cidade" width="350">'
    }
};

// Função que atualiza a tela com textos e imagens
function mostrarConteudo(tema) {
    const container = document.getElementById('conteudo-principal');
    const info = dadosTrabalho[tema];

    // Monta a lista de tópicos
    let listaItens = "";
    info.pontos.forEach(item => {
        listaItens += `<li>${item}</li>`;
    });

    // Substitui o texto e insere a imagem correspondente na tela
    container.innerHTML = `
        <h2>${info.titulo}</h2>
        <p>${info.texto}</p>
        
        <div>
            ${info.imagemHtml}
        </div>
        
        <h3>Principais Características:</h3>
        <ul>${listaItens}</ul>
    `;
}