const formulario = document.getElementById('meuFormulario'); 

function getValue(id){
    const el = document.getElementById(id);
    return el ? el.value.trim() : '';
}
function setValue(id, valor =''){
    const el = document.getElementById(id);
    if(el) el.value = valor;
}

formulario.addEventListener('submit', (e) =>{
    e.preventDefault()
    if (lista_arquivos.length < 1 || lista_produtos.length < 1) {
        e.preventDefault(); 
        alert('Por favor, adicione pelo menos um PRODUTO e um ARQUIVO antes de enviar.');
        return; 
    }
    const endereco ={
        cep:getValue('cep'),
        logradouro: getValue('endereco'),
        numero: getValue('numero'),
        complemento: getValue('complemento'),
        bairro: getValue('bairro'),
        municipio: getValue('municipio'),
        estado: getValue('estado')
    }

    const dadosJson = {
        razaoSocial: getValue('razao_social'),
        nomeFantasia: getValue('nome_fantasia'),
        cnpj: getValue('cnpj'),
        inscricaoEstadual:getValue('inscricao_estadual'),
        inscricaoMunicipal:getValue('inscricao_municipal'),
        nomeContato:getValue('nome_contato'),
        telefoneContato:getValue('telefone_contato'),
        emailContato:getValue('email_contato'),
        endereco: endereco,
        produtos: lista_produtos,
        anexos: lista_arquivos

    }

     const jsonDados = JSON.stringify(dadosJson)
     console.log(dadosJson)
     console.log(jsonDados)
})
     
