var estoqueSimples = 40;
var estoqueCompleto = 25;
var estoqueFamilia = 10;

var precoSimples = 8;
var precoCompleto = 15;
var precoFamilia = 35;

function vender() {
    var qtdSimples = parseInt(document.getElementById("simples").value) || 0;
    var qtdCompleto = parseInt(document.getElementById("completo").value) || 0;
    var qtdFamilia = parseInt(document.getElementById("familia").value) || 0;

    if (qtdSimples > estoqueSimples || qtdCompleto > estoqueCompleto || qtdFamilia > estoqueFamilia) {
        document.getElementById("resultado").innerHTML = 
            "<p style='color: red;'><strong>Erro:</strong> Estoque insuficiente! Operação bloqueada.</p>";
        return;
    }

    estoqueSimples = estoqueSimples - qtdSimples;
    estoqueCompleto = estoqueCompleto - qtdCompleto;
    estoqueFamilia = estoqueFamilia - qtdFamilia;

    var total = (qtdSimples * precoSimples) + (qtdCompleto * precoCompleto) + (qtdFamilia * precoFamilia);
    var media = total / 3;

    document.getElementById("resultado").innerHTML = 
        "<p style='color: green;'><strong>Venda realizada com sucesso!</strong></p>" +
        "<p>Total arrecadado: <strong>R$ " + total.toFixed(2) + "</strong></p>" +
        "<p>Média de faturamento: <strong>R$ " + media.toFixed(2) + "</strong></p>" +
        "<p>Unidades remanescentes:</p>" +
        "<p>Simples: " + estoqueSimples + " | Completo: " + estoqueCompleto + " | Família: " + estoqueFamilia + "</p>";
}