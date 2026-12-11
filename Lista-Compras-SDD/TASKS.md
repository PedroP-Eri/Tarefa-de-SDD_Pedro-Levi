# TASKS — Lista de Compras

## 1. Objetivo

Dividir o desenvolvimento do aplicativo Lista de Compras em tarefas pequenas, sequenciais e verificáveis.

Cada tarefa deverá respeitar os requisitos definidos no `SPEC.md` e as decisões técnicas estabelecidas no `PLAN.md`.

O desenvolvimento utilizará somente HTML, CSS, JavaScript puro e `localStorage`.

## 2. Estrutura do Projeto

Todos os arquivos deverão permanecer na pasta `Lista-Compras-SDD`.

```text
Lista-Compras-SDD/
│
├── SPEC.md
├── PLAN.md
├── TASKS.md
│
├── index.html
├── style.css
└── script.js
```

## 3. Lista de Tarefas

### T01 — Criar a estrutura inicial

**Dependências:** Nenhuma.

**Arquivos envolvidos:**
- `index.html`
- `style.css`
- `script.js`

**Atividades:**
- Criar os três arquivos da aplicação.
- Verificar se todos estão na pasta correta.
- Preparar a estrutura inicial do projeto.

**Critério de conclusão:**
- Os três arquivos existem na pasta `Lista-Compras-SDD`.

### T02 — Construir a estrutura HTML

**Dependências:** T01.

**Arquivo envolvido:**
- `index.html`

**Atividades:**
- Criar a estrutura básica do documento HTML5.
- Definir o título Lista de Compras.
- Criar um campo para digitar o nome dos produtos.
- Criar um botão para adicionar itens.
- Criar a área de exibição da lista.
- Criar uma área para mensagens e indicação de lista vazia.
- Vincular os arquivos CSS e JavaScript.

**Critério de conclusão:**
- A página abre no navegador.
- O campo de texto, botão e área da lista estão visíveis.
- Os arquivos CSS e JavaScript estão corretamente vinculados.

### T03 — Desenvolver a estilização

**Dependências:** T02.

**Arquivo envolvido:**
- `style.css`

**Atividades:**
- Definir cores, fontes e aparência geral.
- Organizar os elementos da página.
- Estilizar o campo de texto e os botões.
- Definir a aparência dos itens cadastrados.
- Criar diferenciação visual para itens comprados.
- Estilizar a indicação de lista vazia.
- Adaptar a interface para diferentes tamanhos de tela.

**Critério de conclusão:**
- A interface apresenta os elementos organizados.
- Os itens comprados possuem aparência diferente dos não comprados.
- A página permanece utilizável em diferentes tamanhos de tela.

### T04 — Preparar a estrutura de dados e a exibição dos itens

**Dependências:** T02.

**Arquivo envolvido:**
- `script.js`

**Atividades:**
- Criar a estrutura responsável por armazenar os itens.
- Definir os atributos `id`, `nome` e `comprado`.
- Criar uma função responsável por exibir os itens na página.
- Garantir que cada item seja identificado individualmente.
- Definir o estado inicial como não comprado.
- Implementar a indicação de lista vazia.

**Critério de conclusão:**
- A aplicação consegue representar os itens utilizando os três atributos definidos.
- A lista vazia é apresentada sem erros.
- Cada item pode ser identificado independentemente de seu nome.

### T05 — Implementar a persistência com localStorage

**Dependências:** T04.

**Arquivo envolvido:**
- `script.js`

**Atividades:**
- Definir a chave de armazenamento `listaCompras`.
- Criar uma função para salvar os itens no `localStorage`.
- Converter os dados para JSON antes do armazenamento.
- Criar uma função para recuperar os dados armazenados.
- Recuperar automaticamente a lista ao abrir a aplicação.
- Preservar os estados dos itens.
- Tratar dados armazenados inválidos, evitando falhas e informando o usuário.

**Critério de conclusão:**
- Os dados são armazenados utilizando a chave definida.
- A lista é recuperada após recarregar a página.
- Os estados dos itens são preservados.
- Dados inválidos não impedem a abertura da aplicação.

### T06 — Implementar a adição de itens

**Dependências:** T04 e T05.

**Arquivos envolvidos:**
- `index.html`
- `script.js`

**Atividades:**
- Capturar o nome informado pelo usuário.
- Remover espaços no início e no final do nome.
- Impedir o cadastro de nomes vazios.
- Impedir o cadastro de nomes compostos somente por espaços.
- Permitir nomes repetidos.
- Gerar um identificador próprio para cada item.
- Adicionar o novo item à lista com estado não comprado.
- Atualizar a interface.
- Salvar a alteração no `localStorage`.

**Critério de conclusão:**
- É possível adicionar itens com nomes válidos.
- Nomes vazios ou contendo somente espaços são rejeitados.
- Espaços desnecessários são removidos.
- Nomes repetidos são aceitos como itens independentes.
- Os novos itens permanecem salvos após recarregar a página.

### T07 — Implementar a marcação e desmarcação de itens

**Dependências:** T06.

**Arquivos envolvidos:**
- `index.html`
- `script.js`
- `style.css`

**Atividades:**
- Permitir marcar um item como comprado.
- Permitir desmarcar um item comprado.
- Atualizar o atributo `comprado`.
- Atualizar a aparência visual conforme o estado.
- Salvar as alterações no `localStorage`.

**Critério de conclusão:**
- É possível marcar e desmarcar itens.
- A aparência visual corresponde ao estado de cada item.
- O estado permanece preservado após recarregar a página.

### T08 — Implementar a exclusão de itens

**Dependências:** T06.

**Arquivos envolvidos:**
- `index.html`
- `script.js`

**Atividades:**
- Criar uma opção de exclusão individual para cada item.
- Identificar o item selecionado pelo seu ID.
- Remover somente o item selecionado.
- Atualizar a lista exibida.
- Salvar a alteração no `localStorage`.
- Apresentar a indicação de lista vazia quando todos os itens forem excluídos.

**Critério de conclusão:**
- É possível excluir itens individualmente.
- Itens com nomes repetidos podem ser excluídos separadamente.
- Itens excluídos não reaparecem após recarregar a página.
- A lista vazia permanece vazia após recarregar.

### T09 — Realizar os testes de integração e aceitação

**Dependências:** T01, T02, T03, T04, T05, T06, T07 e T08.

**Arquivos envolvidos:**
- `index.html`
- `style.css`
- `script.js`

**Atividades:**

**Testes de cadastro:**
- Adicionar um item válido.
- Tentar adicionar um nome vazio.
- Tentar adicionar somente espaços.
- Adicionar um nome com espaços nas extremidades.
- Adicionar dois itens com o mesmo nome.

**Testes de compra:**
- Marcar um item como comprado.
- Desmarcar um item comprado.
- Verificar a diferenciação visual.

**Testes de exclusão:**
- Excluir um item específico.
- Excluir o último item.
- Verificar se os itens excluídos não reaparecem.

**Testes de persistência:**
- Adicionar itens e recarregar a página.
- Marcar itens como comprados e recarregar.
- Fechar e abrir novamente o navegador.
- Verificar a recuperação dos dados.
- Excluir todos os itens e recarregar a página.

**Testes de integridade:**
- Verificar se os identificadores são independentes dos nomes.
- Verificar o comportamento da lista vazia.
- Verificar o comportamento diante de dados armazenados inválidos.

**Critério de conclusão:**
- Todos os testes apresentam os resultados esperados.
- Os requisitos funcionais e critérios de aceitação da SPEC são atendidos.
- A aplicação funciona sem servidor, login ou bibliotecas externas.

## 4. Ordem de Execução e Dependências

| Tarefa | Descrição | Dependência |
|---|---|---|
| T01 | Estrutura inicial | Nenhuma |
| T02 | Estrutura HTML | T01 |
| T03 | Estilização CSS | T02 |
| T04 | Estrutura de dados e exibição | T02 |
| T05 | Persistência local | T04 |
| T06 | Adição de itens | T04, T05 |
| T07 | Marcação e desmarcação | T06 |
| T08 | Exclusão de itens | T06 |
| T09 | Testes finais | Todas |

## 5. Definição de Conclusão

O desenvolvimento será considerado concluído quando:

- Todas as tarefas estiverem concluídas.
- Todas as funcionalidades previstas na SPEC estiverem implementadas.
- A persistência com `localStorage` estiver funcionando.
- Os casos de borda estiverem tratados.
- Todos os critérios de aceitação forem verificados.
- A aplicação funcionar localmente no navegador.

## 6. Restrições

- Não utilizar frameworks.
- Não utilizar bibliotecas de terceiros.
- Não utilizar servidores ou APIs.
- Não utilizar bancos de dados externos.
- Não criar arquivos adicionais para a aplicação.
- Não implementar funcionalidades fora do escopo aprovado.
- Seguir a ordem de dependências estabelecida.
- Implementar e verificar uma tarefa por vez.