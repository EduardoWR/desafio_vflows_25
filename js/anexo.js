const btn_add_anexo = document.getElementById('btn_add_anexo');
const ul_lista_anexos = document.getElementById('lista_anexo');
const input_anexo = document.getElementById('input_anexo');

let lista_arquivos = []; 

btn_add_anexo.addEventListener('click', (e)=>{
    e.preventDefault();
    input_anexo.click();

    input_anexo.addEventListener('change', () => {
    const arq = input_anexo.files; 

    if (arq.length > 0) {
        const arquivoSelecionado = arq[0];
        const arquivo ={
            indice: lista_arquivos.length+1,
            nome: arquivoSelecionado.name,
            blobArquivo: arquivoSelecionado
        }

        addSessionStorage(arquivo);
        lista_arquivos.push(arquivo);
        addAnexoUl(arquivo);
        setValue('input_anexo');
    } else {
        alert('Nenhum arquivo selecionado');
    }
    });

})

function addAnexoUl(arquivo){
    let li = document.createElement('li');
    li.classList.add('item');
    li.innerHTML = `
    <div>
        <button type="button" class="btn_lixeira"><img src="assets/img/icons8-trash-can-64.png" alt=""></button>
        <button type="button" class="btn_visualizacao"><img src="assets/img/icons8-olho-64.png" alt=""></button>
    </div>
    <p class="nome_anexo"><span class="id_anexo"> ${arquivo.indice}</span> - ${arquivo.nome}</p>`;
    ul_lista_anexos.appendChild(li);
}
    
ul_lista_anexos.addEventListener('click', function(ev){
    ev.preventDefault();
    const btn_visualizacao =ev.target.closest('.btn_visualizacao img'); 
    const btn = ev.target.closest('.btn_lixeira img');
    
    if (btn) {
        const li = btn.closest('li');
        const idAnexo = parseInt(li.querySelector('.id_anexo').textContent);

        lista_arquivos = lista_arquivos.filter(a => a.indice !== idAnexo);
        li.remove();

        const id_anexos = ul_lista_anexos.querySelectorAll('.id_anexo');
        window.sessionStorage.removeItem(`arquivo_${idAnexo}`);
        sessionStorage.clear();
        lista_arquivos.map((a,index)=>{
            a.indice = index+1;
            addSessionStorage(a);
        })
        Array.from(id_anexos).map((indice, index)=>{
            indice.innerText = index+1;
        })

    }

    if(btn_visualizacao){
        visualizacao(btn_visualizacao);
    }
})

function addSessionStorage(arquivo) {
    const urlTemporaria = URL.createObjectURL(arquivo.blobArquivo);
    sessionStorage.setItem(`arquivo_${arquivo.indice}`, urlTemporaria);
    console.log("Arquivo salvo como URL temporária:", urlTemporaria);
}

function visualizacao(btn){

    const li = btn.closest('li');
    const idAnexo = parseInt(li.querySelector('.id_anexo').textContent);
    const objetoEncontrado = lista_arquivos.find(obj => obj.indice === idAnexo);
    const urlArquivo = URL.createObjectURL(objetoEncontrado.blobArquivo);

    window.open(urlArquivo, '_blank');
    const linkDownload = document.createElement('a');
    linkDownload.href = urlArquivo;
    linkDownload.download = objetoEncontrado.nome || 'arquivo';

    document.body.appendChild(linkDownload);
    linkDownload.click();
    document.body.removeChild(linkDownload);
}