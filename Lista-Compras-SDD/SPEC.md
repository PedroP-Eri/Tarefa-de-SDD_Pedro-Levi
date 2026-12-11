# SPEC — Lista de Compras

## 1. Objetivo

Criar um aplicativo web chamado **Lista de Compras**, destinado a um único usuário, que permita organizar itens de compras de maneira simples e prática.

O aplicativo deverá funcionar diretamente no navegador, sem necessidade de login, servidor ou conexão com banco de dados externo.

As informações deverão ser armazenadas localmente no navegador, permitindo que a lista e o estado dos itens sejam preservados após recarregar ou fechar e abrir novamente o navegador.

## 2. Escopo

O aplicativo deverá permitir:

- Adicionar itens à lista por meio de seus nomes.
- Marcar itens como comprados.
- Desmarcar itens anteriormente marcados como comprados.
- Excluir itens individualmente.
- Preservar os dados da lista no mesmo navegador.
- Exibir os itens cadastrados e seus respectivos estados.

## 3. Exclusões

Não fazem parte deste projeto:

- Sistema de login ou cadastro de usuários.
- Gerenciamento de múltiplos usuários.
- Servidor ou API.
- Banco de dados externo.
- Sincronização entre dispositivos ou navegadores.
- Compartilhamento de listas.
- Cadastro de preços ou quantidades.
- Categorias de produtos.
- Histórico de compras.
- Integração com lojas ou supermercados.

## 4. Requisitos Funcionais

**RF01 — Adicionar itens**

O sistema deve permitir que o usuário adicione itens informando seus nomes.

**RF02 — Validar nomes**

O sistema deve impedir a adição de itens com nomes vazios ou compostos somente por espaços.

**RF03 — Remover espaços desnecessários**

O sistema deve remover automaticamente os espaços em branco no início e no final dos nomes informados.

**RF04 — Permitir nomes repetidos**

O sistema deve permitir o cadastro de dois ou mais itens com o mesmo nome.

**RF05 — Marcar como comprado**

O sistema deve permitir que o usuário marque um item como comprado.

**RF06 — Desmarcar como comprado**

O sistema deve permitir que o usuário desmarque um item anteriormente marcado como comprado.

**RF07 — Excluir itens**

O sistema deve permitir a exclusão individual de qualquer item da lista.

**RF08 — Armazenar informações localmente**

O sistema deve armazenar os itens e seus estados no próprio navegador, sem utilizar serviços externos.

**RF09 — Recuperar informações**

O sistema deve recuperar automaticamente os dados armazenados quando o aplicativo for aberto novamente ou a página for recarregada.

**RF10 — Preservar lista vazia**

Quando todos os itens forem excluídos, o sistema deve preservar a lista vazia após a atualização da página.

**RF11 — Exibir itens**

O sistema deve apresentar os itens cadastrados, permitindo identificar visualmente quais foram comprados e quais ainda não foram comprados.

## 5. Regras de Negócio

**RN01:** Cada item deve possuir um identificador próprio, mesmo quando dois ou mais itens tiverem o mesmo nome.

**RN02:** O nome de um item não pode ser vazio ou conter somente espaços em branco.

**RN03:** Os espaços no início e no final dos nomes devem ser removidos antes do cadastro.

**RN04:** Os nomes dos itens não precisam ser únicos.

**RN05:** Todo item deve possuir um estado que indique se foi comprado ou não.

**RN06:** Um item deve iniciar com o estado de não comprado.

**RN07:** A exclusão de um item deve removê-lo permanentemente da lista armazenada.

**RN08:** As alterações realizadas na lista devem ser preservadas localmente.

**RN09:** Os dados devem permanecer disponíveis no mesmo navegador enquanto o armazenamento local não for apagado.

**RN10:** O aplicativo não deve depender de conexão com a internet ou de um servidor para suas funcionalidades principais.

## 6. Casos de Borda

**CE01 — Cadastro de nome vazio**

Ao tentar adicionar um item sem informar um nome, o sistema deve impedir o cadastro.

**CE02 — Cadastro contendo apenas espaços**

Ao informar um nome composto somente por espaços, o sistema deve impedir o cadastro.

**CE03 — Cadastro com espaços nas extremidades**

Ao informar um nome com espaços no início ou no final, o sistema deve removê-los antes de adicionar o item.

Exemplo: `"  Arroz  "` deve ser armazenado como `"Arroz"`.

**CE04 — Cadastro de nomes repetidos**

Ao adicionar dois itens com o mesmo nome, o sistema deve manter ambos como registros independentes.

**CE05 — Lista sem itens**

Quando não houver itens cadastrados, o sistema deve apresentar uma lista vazia, sem erros.

**CE06 — Exclusão do último item**

Quando o último item for excluído, a lista deve permanecer vazia, inclusive após recarregar a página.

**CE07 — Recarregamento da página**

Após recarregar a página, o sistema deve recuperar os itens cadastrados e seus respectivos estados.

**CE08 — Fechamento do navegador**

Após fechar e abrir novamente o navegador, os dados devem continuar disponíveis, desde que o armazenamento local não tenha sido apagado e seja utilizado o mesmo navegador.

**CE09 — Alteração do estado de compra**

Ao marcar ou desmarcar um item como comprado, o novo estado deve ser preservado após recarregar a página.

## 7. Critérios de Aceitação

**CA01:** Deve ser possível adicionar um item informando um nome válido.

**CA02:** O sistema deve rejeitar nomes vazios ou compostos somente por espaços.

**CA03:** O sistema deve remover espaços desnecessários no início e no final dos nomes.

**CA04:** Deve ser possível adicionar itens com nomes iguais sem que um substitua o outro.

**CA05:** Deve ser possível marcar um item como comprado.

**CA06:** Deve ser possível desmarcar um item anteriormente marcado como comprado.

**CA07:** Deve ser possível excluir um item individualmente.

**CA08:** Após excluir um item, ele não deve reaparecer ao recarregar a página.

**CA09:** Os itens cadastrados devem continuar disponíveis após recarregar a página.

**CA10:** Os estados de compra devem continuar preservados após recarregar a página.

**CA11:** A lista deve continuar vazia após recarregar a página quando todos os itens tiverem sido excluídos.

**CA12:** Os dados devem permanecer disponíveis após fechar e abrir novamente o mesmo navegador, desde que o armazenamento local não tenha sido apagado.

**CA13:** As funcionalidades principais devem funcionar sem servidor, login ou banco de dados externo.

---

## 8. Definição de Conclusão

O projeto será considerado de acordo com esta especificação quando todos os requisitos funcionais e critérios de aceitação forem atendidos e os comportamentos descritos nos casos de borda forem verificados.

Nenhuma funcionalidade fora do escopo deverá ser implementada sem uma alteração prévia desta especificação.