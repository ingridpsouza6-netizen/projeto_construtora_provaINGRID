alert("JavaScript funcionando!");
let lista = [];

document.getElementById("formLote").addEventListener("submit", function(e){

    e.preventDefault();

    let descricao = document.getElementById("descricao").value;
    let comprimento = Number (document.getElementById("comprimento").valu);
    let largura = Number (document.getElementById("largura").value);

    let area = comprimento * largura;
    let valor = area * 550;

    let adicional = 0;

    if(valor <= 20000){
        adicional = 0;
    }
    else if(valor <= 100000){
        adicional = valor * 0.05;
    }
    else if(valor <= 500000){
        adicional = valor * 0.10;
    }
    else if(valor <= 1000000){
        adicional = valor * 0.15;
    }
    
    }

    lista.push({
        descricao: descricao,
        comprimento: comprimento,
        largura: largura,
        area: area,
        valor: valor,
        adicional: adicional
    });

    let resultado = "";

    for(let i = 0; i < lista.length; i++){

        resultado += "<hr>";
        resultado += "<p><b>Descrição:</b> " + lista[i].descricao + "</p>";
        resultado += "<p><b>Comprimento:</b> " + lista[i].comprimento + " m</p>";
        resultado += "<p><b>Largura:</b> " + lista[i].largura + " m</p>";
        resultado += "<p><b>Área:</b> " + lista[i].area + " m²</p>";
        resultado += "<p><b>Valor:</b> R$ " + lista[i].valor.toFixed(2) + "</p>";

        if(lista[i].adicional == 0){
            resultado += "<p><b>Adicional:</b> Isento</p>";
        }else{
            resultado += "<p><b>Adicional:</b> R$ " + lista[i].adicional.toFixed(2) + "</p>";
        }
    }

    document.getElementById("listaLotes").innerHTML = resultado;

    document.getElementById("formLote").reset();
});