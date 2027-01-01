# Caco Caco, consulta offline

Versão em tela cheia do Caco Caco para consultar treinos, refeições e evolução sem internet.

**Abrir o app:** https://andieabrado.github.io/caco-caco/

- Só consulta. Registrar, conversar com o Caco Caco, fotos e conexões ficam no app completo, no Claude, com internet.
- Com internet, o ícone abre direto o app completo, com a opção de ficar na consulta. Sem internet, mostra a consulta.
- Os dados são uma cópia colada pela pessoa e ficam só no aparelho dela. Nada é enviado a servidores, e nada pessoal fica neste repositório.
- Para atualizar: no app completo, na tela Hoje, Levar para o offline. Aqui, Atualizar dados.

- `caco-caco.mobileconfig`: perfil do iPhone que só cria um ícone em tela cheia para o app completo. Dá para remover em Ajustes.

## Para alterar

São arquivos simples, sem etapa de montagem. O modo consulta está em `consulta.js`; as telas, em `app.js`. Depois de mudar qualquer arquivo, troque o valor de `VERSAO` em `sw.js`; sem isso, os celulares continuam com a versão guardada.

Fontes Barlow e Barlow Condensed, licença SIL Open Font License (texto em `fontes/`).
