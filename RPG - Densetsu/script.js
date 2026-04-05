const tabela = document.getElementById('atributos');
let total;
let resultadoRolar;

// Atualizar o total sempre que os valores da tabela forem editados
tabela.addEventListener('input', function(e) {
    const linha = e.target.closest('tr');
    const valor = parseInt(linha.querySelector('.valor').textContent);
    const bonus = parseInt(linha.querySelector('.bonus').textContent);
    total = valor + bonus;
});

const botoesRolar = document.querySelectorAll('.rolar');

botoesRolar.forEach(botao => {
    botao.addEventListener('click', function() {
        const linha = botao.closest('tr');
        let valor = parseInt(linha.querySelector('.valor').textContent);
        let bonus = parseInt(linha.querySelector('.bonus').textContent);
        total = valor + bonus;
        let rolagem = Math.floor(Math.random() * 20) + 1;
        resultadoRolar = verificarResultado(total, rolagem);
        alert(`Valor de Habilidade: ${total}\nDado: ${rolagem}\nResultado: ${resultadoRolar}`);
    });
});



function verificarResultado(value, rolagem) {
    if (value <= 0) {
        return "Insira um valor válido.";
    }

    let sucessoExtremo, sucessoBom, sucesso;
    
    switch (value) {
        case 1:
            sucesso = 20;
            sucessoBom = -1;
            sucessoExtremo = -1;
            break;
        case 2:
            sucesso = 19;
            sucessoBom = 20;
            sucessoExtremo = -1;
            break;
        case 3:
            sucesso = 18;
            sucessoBom = 20;
            sucessoExtremo = -1;
            break;
        case 4:
            sucesso = 17;
            sucessoBom = 19;
            sucessoExtremo = -1;
            break;
        case 5:
            sucesso = 16;
            sucessoBom = 19;
            sucessoExtremo = 20;
            break;
        case 6:
            sucesso = 15;
            sucessoBom = 18;
            sucessoExtremo = 20;
            break;
        case 7:
            sucesso = 14;
            sucessoBom = 18;
            sucessoExtremo = 20;
            break;
        case 8:
            sucesso = 13;
            sucessoBom = 17;
            sucessoExtremo = 20;
            break;
        case 9:
            sucesso = 12;
            sucessoBom = 17;
            sucessoExtremo = 20;
            break;
        case 10:
            sucesso = 11;
            sucessoBom = 16;
            sucessoExtremo = 19;
            break;
        case 11:
            sucesso = 10;
            sucessoBom = 16;
            sucessoExtremo = 19;
            break;
        case 12:
            sucesso = 9;
            sucessoBom = 15;
            sucessoExtremo = 19;
            break;
        case 13:
            sucesso = 8;
            sucessoBom = 15;
            sucessoExtremo = 19;
            break;
        case 14:
            sucesso = 7;
            sucessoBom = 14;
            sucessoExtremo = 19;
            break;
        case 15:
            sucesso = 6;
            sucessoBom = 14;
            sucessoExtremo = 18;
            break;
        case 16:
            sucesso = 5;
            sucessoBom = 13;
            sucessoExtremo = 18;
            break;
        case 17:
            sucesso = 4;
            sucessoBom = 13;
            sucessoExtremo = 18;
            break;
        case 18:
            sucesso = 3;
            sucessoBom = 12;
            sucessoExtremo = 18;
            break;
        case 19:
            sucesso = 2;
            sucessoBom = 12;
            sucessoExtremo = 18;
            break;
        case 20:
            sucesso = 2;
            sucessoBom = 11;
            sucessoExtremo = 18;
            break;
        default:
            return "Valor de habilidade inválido.";
    }

    if (rolagem === 1) {
        return "Erro Crítico!!!";
    } else if (rolagem >= sucessoExtremo && sucessoExtremo !== -1) {
        return "Sucesso Extremo!!!";
    } else if (rolagem >= sucessoBom && sucessoBom !== -1) {
        return "Sucesso Bom!";
    } else if (rolagem >= sucesso) {
        return "Sucesso.";
    } else {
        return "Falha.";
    }
}
