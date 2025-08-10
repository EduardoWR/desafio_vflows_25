const dialog = document.getElementById("erro-dialog");
const fecharDialogBtn = document.getElementById("fechar-dialog");

async function buscarCep() {
    const cep = getValue('cep');
    if(!validarCep(cep)){
        limparCamposCep();
        return
    }
    try {
        const response = await fetch('https://viacep.com.br/ws/'+cep+'/json/');
        if(!response.ok){
            throw new Error('Erro na busca do CEP: '+ response.status);
        }
        const dados = await response.json();
        if(!dados.erro){
            exibirEndereco(dados);
        }else{
            limparCamposCep();
            dialog.showModal();
        }
    } catch (error) {
        console.error('Erro ao buscar CEP:', error);
        alert('Não foi possível buscar o CEP. Tente novamente mais tarde.'); 
    }
}

function exibirEndereco(dadosJson){
    setValue('endereco', dadosJson.logradouro);
    setValue('bairro', dadosJson.bairro);
    setValue('municipio', dadosJson.localidade);
    setValue('estado', dadosJson.uf);
}

function limparCamposCep(){
    setValue('endereco');
    setValue('bairro');
    setValue('municipio');
    setValue('estado');
}

function validarCep(cep){
    const re = /^[0-9]{8}$|^[0-9]{5}-[0-9]{3}$/;
    return re.test(cep);
}

fecharDialogBtn.addEventListener('click', () =>{
    dialog.close();
})

cep.addEventListener('input', () =>{
    if(validarCep(getValue('cep'))){
        buscarCep();
    }else{
        limparCamposCep();
    } 
})