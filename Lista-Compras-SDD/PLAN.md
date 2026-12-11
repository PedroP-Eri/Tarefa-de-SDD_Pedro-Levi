# PLAN — Lista de Compras

## 1. Objetivo do Planejamento

Definir a estrutura técnica e as responsabilidades de cada arquivo do aplicativo Lista de Compras.

A solução utilizará somente HTML, CSS e JavaScript puro, com armazenamento local por meio do `localStorage`.

Não serão utilizados frameworks, bibliotecas de terceiros, servidores ou bancos de dados externos.

## 2. Estrutura de Arquivos

O projeto terá a seguinte estrutura:

```text
Lista-Compras-SDD/
│
├── index.html
├── style.css
└── script.js
```

### 2.1. index.html

Responsável pela estrutura e pelo conteúdo da aplicação.

Deverá conter:

- Estrutura básica do documento HTML.
- Título da aplicação.
- Campo para digitação do nome dos itens.
- Botão para adicionar itens.
- Área destinada à exibição da lista.
- Elementos necessários para identificar os itens comprados.
- Referências ao arquivo `style.css` e ao arquivo `script.js`.

### 2.2. style.css

Responsável pela apresentação visual da aplicação.

Deverá controlar:

- Cores e fontes.
- Organização dos elementos na página.
- Aparência do campo de texto e dos botões.
- Apresentação dos itens cadastrados.
- Diferenciação visual entre itens comprados e não comprados.
- Aparência da lista vazia.
- Adaptação da interface para diferentes tamanhos de tela.

### 2.3. script.js

Responsável pelo funcionamento e pelas regras de negócio da aplicação.

Deverá implementar:

- Adição de itens.
- Validação dos nomes informados.
- Remoção de espaços desnecessários.
- Geração de identificadores únicos.
- Marcação e desmarcação de itens como comprados.
- Exclusão individual de itens.
- Atualização da lista exibida na página.
- Integração com o `localStorage`.
- Recuperação dos dados armazenados ao abrir a aplicação.

## 3. Decisões Técnicas

### 3.1. Tecnologias

| Tecnologia | Responsabilidade |
|---|---|
| HTML5 | Estrutura da aplicação |
| CSS3 | Estilização da interface |
| JavaScript | Lógica e funcionalidades |
| localStorage | Persistência dos dados |

### 3.2. Organização dos dados

Cada item deverá ser representado por um objeto contendo:

- `id`: identificador único do item.
- `nome`: nome do produto.
- `comprado`: valor booleano que indica se o item foi comprado.

Exemplo ilustrativo da organização dos dados:

```json
[
  {
    "id": 1,
    "nome": "Arroz",
    "comprado": false
  },
  {
    "id": 2,
    "nome": "Leite",
    "comprado": true
  }
]
```

Os identificadores serão independentes dos nomes, permitindo cadastrar produtos repetidos sem conflitos.

### 3.3. Validação

Antes de adicionar um item, o sistema deverá:

1. Verificar se o campo foi preenchido.
2. Remover espaços em branco no início e no final.
3. Verificar novamente se o nome não está vazio.
4. Adicionar o item caso seja válido.

Nomes repetidos serão permitidos.

### 3.4. Atualização da interface

Sempre que um item for adicionado, marcado, desmarcado ou excluído, a interface deverá ser atualizada para apresentar o estado atual da lista.

Os itens comprados deverão possuir uma diferenciação visual em relação aos itens não comprados.

Quando não houver itens cadastrados, a aplicação deverá apresentar uma indicação de lista vazia.

## 4. Estratégia de Persistência

O armazenamento será realizado utilizando o `localStorage` do navegador.

### 4.1. Salvamento

Após qualquer alteração na lista, os dados atualizados deverão ser convertidos para JSON e armazenados no `localStorage`.

Será utilizada uma chave fixa:

`listaCompras`

### 4.2. Recuperação

Ao abrir a aplicação:

1. O JavaScript deverá consultar a chave `listaCompras`.
2. Caso existam dados armazenados, deverá recuperá-los.
3. Os dados deverão ser convertidos de JSON para objetos JavaScript.
4. A lista deverá ser apresentada na interface com seus estados anteriores.

### 4.3. Lista inicialmente vazia

Caso não existam dados armazenados, a aplicação deverá iniciar com uma lista vazia.

### 4.4. Exclusão de itens

Quando um item for excluído, a alteração deverá ser salva imediatamente, impedindo que o item reapareça após recarregar a página.

### 4.5. Limitações do armazenamento

Os dados serão armazenados somente no navegador utilizado.

A lista não será compartilhada entre dispositivos ou navegadores diferentes.

A limpeza dos dados do navegador poderá apagar permanentemente a lista armazenada.

Caso os dados armazenados sejam inválidos ou não possam ser recuperados, a aplicação deverá evitar falhas e informar o problema ao usuário.

## 5. Execução Local

A aplicação não dependerá de servidor ou instalação de ferramentas adicionais.

Para executar:

1. Abrir a pasta `Lista-Compras-SDD` no VS Code.
2. Verificar se os três arquivos estão presentes.
3. Abrir o arquivo `index.html` diretamente no navegador.
4. Utilizar as funcionalidades da aplicação.

A persistência deverá ser verificada no mesmo navegador e na mesma origem utilizada durante os testes.

## 6. Estratégia de Testes

Os testes serão realizados manualmente no navegador, utilizando o VS Code para editar os arquivos.

### 6.1. Testes de cadastro

- Adicionar um item com nome válido.
- Tentar adicionar um campo vazio.
- Tentar adicionar um nome contendo somente espaços.
- Adicionar um nome com espaços no início e no final.
- Adicionar dois itens com o mesmo nome.

### 6.2. Testes de compra

- Marcar um item como comprado.
- Desmarcar um item comprado.
- Verificar a diferenciação visual dos estados.

### 6.3. Testes de exclusão

- Excluir um item específico.
- Excluir o último item restante.
- Verificar se os itens excluídos não reaparecem após recarregar.

### 6.4. Testes de persistência

- Adicionar itens e recarregar a página.
- Marcar itens como comprados e recarregar.
- Fechar e abrir novamente o navegador.
- Verificar se os dados continuam disponíveis.
- Excluir todos os itens e verificar se a lista permanece vazia após recarregar.

### 6.5. Testes de integridade

- Verificar se nomes repetidos são mantidos como itens independentes.
- Verificar se cada item possui um identificador próprio.
- Verificar se a aplicação funciona quando não existem itens cadastrados.
- Verificar o comportamento quando os dados armazenados são inválidos.

## 7. Critérios de Conclusão

O planejamento será considerado atendido quando:

- Os três arquivos estiverem definidos com responsabilidades claras.
- Todas as funcionalidades da SPEC estiverem contempladas.
- A estratégia de armazenamento local estiver definida.
- A execução não depender de servidor ou bibliotecas externas.
- Os testes necessários estiverem identificados.
- Todos os requisitos e critérios de aceitação da SPEC puderem ser verificados.

## 8. Restrições do Projeto

Durante o desenvolvimento deverão ser respeitadas as seguintes restrições:

- Não utilizar frameworks.
- Não utilizar bibliotecas de terceiros.
- Não utilizar servidores ou APIs.
- Não utilizar bancos de dados externos.
- Não implementar funcionalidades fora do escopo aprovado sem atualizar a SPEC.
- Manter a estrutura limitada aos três arquivos definidos neste planejamento.