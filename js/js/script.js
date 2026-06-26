const lotes = [];

 function calcularAdicional(valorLote) {
    if (valorLote <= 20000) {
         return 0;
    } else if (valorLote <= 100000) {
       return valorLote * 0.05;
     } else if (valorLote <= 500000) {
         return valorLote * 0.10;
    } else if (valorLote <= 1000000) {
         return valorLote * 0.15;
     } else {

    return valorLote * 0.20;
     }
 }

 function exibirLotes() {
     const lista = document.getElementById("listaLotes");
     lista.innerHTML = "";

     for (let i = 0; i < lotes.length; i++) {
         const lote = lotes[i];
         lista.innerHTML += `
            <div>
                <h3>${lote.descricao}</h3>
                <p>Comprimento: ${lote.comprimento} m</p>
                <p>Largura: ${lote.largura} m</p>
                 <p>Área: ${lote.area} m²</p>
                 <p>Valor do lote: R$ ${lote.valor.toFixed(2)}</p>
              <p>Valor adicional:
                    ${lote.adicional === 0
                        ? "Isento"
                         : "R$ " + lote.adicional.toFixed(2)}
                </p>
                 <hr>
             </div>
         `;     }
}

 document.getElementById("formLote").addEventListener("submit", function(event) {

    event.preventDefault();
     const descricao = document.getElementById("descricao").value;
     const comprimento = Number(document.getElementById("comprimento").value);    const largura = Number(document.getElementById("largura").value);     const area = comprimento * largura;
    const valor = area * 550;
   const adicional = calcularAdicional(valor);

   const lote = {
        descricao,
        comprimento,
        largura,
         area,
        valor,
       adicional
    };

     lotes.push(lote);

     exibirLotes();

    document.getElementById("formLote").reset();
 });
