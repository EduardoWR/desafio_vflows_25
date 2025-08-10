Desafio Front-End - Cadastro de Fornecedores e Produtos
Descrição
Este projeto consiste em um formulário para cadastro de fornecedores e seus produtos, seguindo os requisitos técnicos e de layout definidos pelo desafio. O objetivo é demonstrar conhecimento em HTML5, CSS, JavaScript (ES6), com foco em qualidade de código, organização e usabilidade.

Funcionalidades
Cadastro de fornecedor com os campos obrigatórios:
Razão Social, Nome Fantasia, CNPJ, Endereço (autopreenchimento via API de CEP), Nome da pessoa de contato, Telefone, E-mail.
Inclusão de pelo menos um produto na tabela, com campos:
Descrição, Unidade de Medida, Quantidade em Estoque, Valor Unitário e Valor Total (calculado automaticamente).
Inclusão de pelo menos um documento na tabela de anexos.
Armazenamento dos documentos anexados em memória (Blob e Session Storage).
Botões para excluir documentos (removendo da memória) e visualizar (baixar) documentos.
Botão Salvar Fornecedor que abre modal de loading durante o envio e formata os dados em JSON.
JSON pode ser visualizado no console do browser para validação.

Tecnologias Utilizadas
HTML5
CSS3
JavaScript ES6+

Como Executar
Clone este repositório:

git clone 
Abra o arquivo index.html no seu navegador preferido.

Preencha o formulário, adicione produtos e documentos.

Clique em "Salvar Fornecedor" para ver o JSON gerado no console e o modal de envio.

Estrutura do Projeto
   
/assets/     --> Imagens, ícones e recursos estáticos  
/css/        --> Arquivos CSS  
/js/         --> Scripts JavaScript principais  
index.html   --> Página principal com o formulário  
README.md    --> Este arquivo de documentação  