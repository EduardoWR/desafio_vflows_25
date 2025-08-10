const btn_add_produto = document.getElementById('btn_add_produto');
const ul_lista_produtos = document.getElementById('lista_produtos');
const fieldset_produto = document.querySelector('.fieldset_produto');

let lista_produtos = [];

btn_add_produto.addEventListener('click', function(ev){
    ev.preventDefault();

    const produto = {
        indice: lista_produtos.length+1,
        descricaoProduto: getValue('descricaoProduto'),
        und_medida: getValue('und_medida'),
        qtde_estoque: getValue('qtde_estoque'),
        valor_unitario: getValue('valor_unitario'),
        valor_total: (parseFloat(getValue('qtde_estoque'))*parseFloat(getValue('valor_unitario'))).toFixed(2)
    }

    if(verficarValorVazioObjeto(produto)){
        addProdutos(produto);
        lista_produtos.push(produto);
        limparCampos();
    }

})

function verficarValorVazioObjeto(obj) {
  for (const chave in obj) {
    const valor = obj[chave];
    if (valor === null || valor === undefined || valor.toString().trim() === '') {
      alert(`Por favor, preencha o campo "${chave}".`);
      return false;
    }
  }
  return true;
}

function addProdutos(produto){
    let li = document.createElement('li');
    li.classList.add('item');
    li.innerHTML = `
    <button class="btn_lixeira"><img src="assets/img/icons8-trash-can-64.png" alt="Lixeira"></button>
    <fieldset class="fieldset_produto">
        <legend class="legend">Produto - <span class="id_produto">${produto.indice}</span></legend>
        <img src="assets/img/icons8-caixa-100.png" alt="icone-caixa" class="icone-caixa">
        <div class="div_container_item">
            <div class="div_area">
                <div class="div_input">
                    <label class="label">Descrição</label>
                    <input type="text" value="${produto.descricaoProduto}" disabled class="input">
                </div>
            </div>
            <div class="div_area">
                <div class="div_input">
                    <label class="label">UND.Medida</label>
                    <input type="text" value="${produto.und_medida}" disabled class="input">
                </div>
                <div class="div_input">
                    <label class="label">QTDE. em Estoque</label>
                    <input type="number" value="${produto.qtde_estoque}" disabled class="input">
                </div>
                <div class="div_input">
                    <label class="label">Valor Unitario</label>
                    <input type="number" value="${produto.valor_unitario}" disabled class="input">
                </div>
                <div class="div_input">
                    <label class="label">Valor Total</label>
                    <input type="number" value="${produto.valor_total}" disabled class="input">
                </div>
            </div>
        </div>
    </fieldset>`;
    ul_lista_produtos.appendChild(li);
}

function limparCampos(){
    setValue('descricaoProduto');
    setValue('und_medida');
    setValue('qtde_estoque');
    setValue('valor_unitario');
}

ul_lista_produtos.addEventListener('click', function(ev){
    ev.preventDefault();

    const btn = ev.target.closest('.btn_lixeira img');
    if (btn) {
        const li = btn.closest('li');
        const idProduto = parseInt(li.querySelector('.id_produto').textContent);

        lista_produtos = lista_produtos.filter(p => p.indice !== idProduto);
        li.remove();

        const id_produtos = ul_lista_produtos.querySelectorAll('.id_produto');

        lista_produtos.map((p,index)=>{
            p.indice = index+1;
        })
        Array.from(id_produtos).map((indice, index)=>{
            indice.innerText = index+1;
        })
        console.log("Produto removido:", idProduto);
        console.log("Lista atualizada:", lista_produtos);
    }
})
