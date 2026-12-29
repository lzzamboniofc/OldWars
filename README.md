# OldWars — Crônicas de Auren | v0.1 offline

Jogo de estratégia medieval original para navegador, em português, com JavaScript puro, HTML e CSS. Não exige instalação, servidor, banco de dados ou internet.

## Como abrir

- Extraia a pasta OldWars do ZIP.
- Abra `index.html` com Chrome, Edge, Firefox ou outro navegador moderno.
- A versão independente `OldWars.html` (entregue separadamente) reúne a interface, motor, estilos e imagem em um único arquivo.

O jogo salva automaticamente a partida em localStorage. Mantenha o arquivo no mesmo local e use o mesmo navegador/perfil para carregar o progresso. O suporte a armazenamento em arquivos locais depende do navegador; use **Administração → Backup → Exportar progresso** regularmente. A importação substitui a partida atual.

## Começando
Você controla a aldeia Valedoferro, no mundo Terras de Auren. Construa edifícios, recrute unidades e clique nos castelos do mapa para atacar ou espionar. Envie um comandante sobrevivente em uma missão de conquista para tomar uma aldeia. A IA de duas casas rivais evolui e pode enviar saques. O mundo inicial usa velocidades 5× de produção/construção/recrutamento e 10× de deslocamento, para facilitar testes.

## Administração
O menu Administração é intencionalmente aberto no modo offline.
- Editar qualquer aldeia, seus recursos, edifícios, tropas, tecnologias, coordenadas e proprietário.
- Criar/excluir aldeias; preencher armazéns; completar filas.
- Alterar velocidade, IA e pausa; reiniciar o mundo.
- Alterar atributos militares, tempos e custos base de edifícios e tropas.
- Concluir/cancelar movimentações e consultar histórico.
- Exportar/importar backup JSON.

## Arquivos
- `index.html`: estrutura da interface.
- `style.css`: tema responsivo.
- `engine.js`: regras, economia, filas, combate, IA, validação do save.
- `app.js`: interface, administração, armazenamento, eventos.
- `assets/village.webp`: ilustração original para o jogo.
- `tests/`: testes sem dependências externas.

## Testes
Com Node.js instalado, execute dentro da pasta:
```sh
node tests/engine.test.js
node tests/ui-smoke.test.js
```
O primeiro testa a simulação, o segundo executa a renderização e principais ações em um DOM simplificado. Não substitui um teste visual e interativo em um navegador real.

## Limitações da v0.1
Este é um jogo solo local: não há servidor, autenticação, multiplayer ou alianças entre pessoas. A IA é simples, o combate é determinístico, e a imagem panorâmica é ilustrativa (não muda com níveis). Os tempos de partida são medidos pelo relógio local. A simulação calcula o progresso ao reabrir a página. Para preservar performance, a IA processa no máximo as últimas 24 horas de inatividade, enquanto a produção e as filas pendentes são processadas no intervalo completo. O balanceamento ainda é inicial e pode ser ajustado no Admin. Na futura versão online, regras, relógio, permissões e dados deverão migrar para o servidor; localStorage e controle administrativo aberto não fornecem segurança online.
