# OldWars — Crônicas de Auren | v1.0.1 offline

Jogo de estratégia medieval original para navegador, em português, com JavaScript puro, HTML e CSS. Não exige instalação, servidor, banco de dados ou internet.

## v1.0.1 — Revisão mobile

- Vista interativa da aldeia ajustada à largura da tela, com nomes compactos, níveis e os 18 edifícios selecionáveis.
- Mapa com zoom inicial mais distante em celulares, altura limitada à tela, visão ampla opcional e navegação interna em ambas as direções. Resumo territorial, legenda/rotas, minimapa, setores e busca podem ser expandidos conforme a necessidade.
- Menus, recursos, configurações, cartões, filtros e painéis compactados; acesso ao Admin e às configurações mantido no celular. O modo desktop mantém o layout existente.
- Sem alterações nas regras, no motor ou na chave de armazenamento das partidas.

## Novidades v0.3

- **Admin > Mundo** e **Configurações**: produção por recurso, multiplicadores de armazém, consumo, ataque, defesa e saque; velocidade separada das pesquisas; tamanho das filas; frequência, treinamento, evolução e agressividade dos rivais.
- Presets de velocidade, opção de recalcular os prazos em andamento, pausa, avanço temporal de 5 minutos a 24 horas, conclusão de filas e etapas de missões, ajustes em lote por propriedade e povoamento de até 200 aldeias por operação.
- **Relatórios**: seleção individual, seleção dos exibidos, exclusão dos selecionados (inclusive em outros filtros) e exclusão de todos, com confirmação.
- **Mapa**: 48 × 36 campos, geografia agrupada, quatro sprites de assentamentos conforme pontuação, coordenadas nas réguas e setores, modo político, grade e nomes opcionais, visão ampliada, minimapa de toda a região com janela visível, favoritos e anotações persistentes, busca por nome/casa e acesso direto ao Admin.
- Os saves da v0.2 são migrados automaticamente, preservando as coordenadas e aldeias existentes. O território adicional inicialmente está vazio; use **Admin > Mundo > Povoar o mapa** para criar novos assentamentos. As ilustrações e a geografia do mapa mudam, mas as posições e as distâncias entre as aldeias anteriores não mudam.
- Jogo solo, sem backend; administração local e sem autenticação remota.

## Visual v0.2

- Interface medieval com pergaminho, bronze, madeira e bordô, navegação superior e recursos ilustrados.
- Aldeia clicável com 18 edifícios individuais e quatro estágios visuais (1–5, 6–10, 11–20, 21–30), conforme os limites de nível de cada edifício. Terrenos vazios mostram uma prévia do edifício; obras exibem o tempo restante.
- 12 ilustrações originais de tropas no recrutamento, guarnição e seleção de missões.
- Mapa ilustrado com terrenos, castelos variáveis por nível, bandeiras por casa, zoom, arraste, filtros, minimapa, busca por coordenadas e linhas de movimentação.
- Painel administrativo separado visualmente; mantém todas as funções.
- A chave de salvamento local da v0.1 foi preservada. O jogo continua solo/offline, mesmo hospedado.

## Como abrir

- Clone ou baixe o repositório.
- Abra `index.html` com Chrome, Edge, Firefox ou outro navegador moderno.
- Você também pode jogar pela hospedagem GitHub Pages: https://lzzamboniofc.github.io/OldWars/ (quando habilitada).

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
- `style.css`: componentes e estrutura base.
- `theme.css`: nova identidade visual medieval responsiva.
- `engine.js`: regras, economia, filas, combate, IA, validação do save.
- `app.js`: interface, administração, armazenamento, eventos.
- `assets/`: atlases de arte originais (4 estágios de edifícios, tropas, recursos, terrenos e cenário da aldeia).
- `tests/`: testes sem dependências externas.

## Testes
Com Node.js instalado, execute dentro da pasta:
```sh
node tests/engine.test.js
node tests/ui-smoke.test.js
node tests/visual.test.js
```
O primeiro testa a simulação, o segundo executa a renderização e principais ações em um DOM simplificado e o terceiro verifica a presença dos novos assets e controles. Não substitui um teste visual e interativo em um navegador real.

## Limitações da v0.2
Este é um jogo solo local: não há servidor, autenticação, multiplayer ou alianças entre pessoas. A IA é simples, o combate é determinístico; a aldeia usa sprites em quatro estágios e o terreno é um cenário fixo. Os tempos de partida são medidos pelo relógio local. A simulação calcula o progresso ao reabrir a página. Para preservar performance, a IA processa no máximo as últimas 24 horas de inatividade, enquanto a produção e as filas pendentes são processadas no intervalo completo. O mapa é o mundo de 19 × 15 células da v0.1, e o balanceamento ainda é inicial e pode ser ajustado no Admin. Na futura versão online, regras, relógio, permissões e dados deverão migrar para o servidor; localStorage e controle administrativo aberto não fornecem segurança online.

## v0.3.1 — Enciclopédia do reino
Em **Configurações → Informações do jogo**, consulte:
- 18 edifícios, níveis atuais e máximos, requisitos, fases visuais e tabela de custos, tempos e efeitos de todos os níveis.
- 12 unidades, funções, atributos, requisitos, consumo efetivo, custo unitário, tempo de recrutamento e comparativo.
- 3 pesquisas, requisitos por nível, limite da Academia, custo, tempo e bônus acumulado.
- Regras de economia, missões, combate, ranking, filas e parâmetros atuais do mundo.

As tabelas usam as definições e velocidades ativas do motor da partida; ajustes do administrador aparecem no catálogo. O guia sinaliza custos que excedem o armazém máximo com as configurações atuais. Não altera os limites nem o balanceamento existente. As Configurações foram reorganizadas em abas (perfil e backup, administração ao vivo e informações), mantendo o mesmo progresso local.

## v0.4 — Terras especiais e regras configuráveis

- O armazém mantém 3.000 unidades por recurso no nível 1; a curva progressiva chega a 1.000.000 no nível 30 (antes de multiplicadores e bônus). Custos de obras mantêm o crescimento original até o nível 15 e sobem 20% a cada nível posterior, para que o armazém máximo seja alcançável em jogo normal. Ordens antigas mantêm seus custos pagos e seus prazos.
- **Configurações → Tabelas do jogo** mostra as 18 construções (função, níveis, pontos por nível e máximos, produção/efeito, requisitos), todas as tropas e pesquisas em tabelas. Clique no item para abrir o guia por nível. Produção por edifício é sua contribuição, sem renda base nem consumo.
- Aldeias neutras existentes são identificadas como bárbaras, preservando nomes e dados. Uma migração única adiciona assentamentos em posições livres até completar dez bárbaras e uma especialização de cada um dos dez bônus, quando há espaço e quando ainda não existem. Não altera a propriedade nem a posição de aldeias atuais. Bônus permanecem após conquista, mas a evolução neutra termina.
- **Configurações → Regras da partida** permite alternar o crescimento de bárbaras e bônus, especializações, surgimento de novas aldeias, missões, saque, mercado, proteção, consumo, cerco, hospital e IA. Padrões: uma evolução de edifício a cada 600 segundos por aldeia neutra, teto de 3.500/5.500 pontos de edifícios (bárbara/bônus), vantagem de 30%, surgimento automático desativado inicialmente. Alterações e avanço temporal respeitam a pausa. Evolução offline considera até 24 horas; missões bloqueadas em trânsito retornam. Desativar bônus de armazenamento pode limitar o estoque.
- As aldeias especiais podem ser criadas/editadas pelo Admin e filtradas no mapa. Bônus de produção/armazenamento valem imediatamente; bônus de velocidades valem para novas ordens.

Referência conceitual: documentação oficial do Tribal Wars sobre aldeias bárbaras e bônus; valores, arte, especializações e regras específicas foram definidos para OldWars.

## v0.5 — Rivais estratégicos

A inteligência artificial passa a usar os mesmos custos, requisitos, velocidades, filas e regras de batalha do jogador. Duas casas existentes recebem personalidades individuais (Vargan: expansionista; Brumaforte: agressiva). Há cinco perfis selecionáveis — agressivo, defensivo, econômico, expansionista e equilibrado — que influenciam prioridades de construção, composição militar, risco e frequência ofensiva.

Em **Configurações → Rivais e IA** (também em **Admin → Rivais e IA**):
- Escolha personalidade, intensidade ofensiva (0–200%) e controle automático por casa.
- Altere intervalo de ação, chance base de ataque, quantidade por recrutamento, teto de níveis, raio, aldeias processadas por ciclo, limite de território, missões simultâneas e guarnição reservada.
- Controle disputas, conquistas, ataques ao jogador, espionagem, pesquisas e reforços; as regras também estão disponíveis em **Regras da partida**.
- Veja estatísticas e crônicas de até 120 acontecimentos recentes: conquistas, perdas, ataques, espionagens, resultados e reforços. O ranking exibe perfis e acontecimentos recentes. Atualize o painel manualmente para evitar perder campos ainda não salvos.

Cada casa avalia até quatro aldeias por ciclo, em rodízio, com teto inicial de oito aldeias por casa e intervalo inicial de 1.800 s entre ordens de conquista. Ofensivas contra o jogador têm intervalo inicial de 900 s por casa e só uma ofensiva simultânea dos rivais pode estar a caminho. A conquista contra o jogador inicia desativada, e a proteção da última aldeia inicia ativada. Reduzir o teto de território não remove aldeias já conquistadas. Conquistas usam comandante e forças estimadas favoráveis; a IA mantém guarnição, prioriza alvos, tenta espionagem quando disponível e envia reforços quando pode chegar antes do ataque. Recrutamento respeita estoque e consumo previsto de alimento. A IA não altera tropas e níveis instantaneamente. O reconhecimento das forças inimigas é uma estimativa, não garantia de vitória.

O save continua na mesma chave local; os novos perfis e estatísticas são inicializados sem substituir aldeias ou reaplicar inteligência estratégica ao tempo anterior à migração. Filas e missões já existentes continuam conforme regras vigentes. A simulação processa até 24 h de ações automáticas offline; em cenários extremos, um limite de eventos prioriza a conclusão de ordens já pagas. Tribos e diplomacia permanecem para a futura v0.6.

Teste adicional: \`node tests/ai-strategy.test.js\` (filas e custos, perfis, migração, pausa, conquista, limites, proteção, espionagem, guerras, reforços e 24 horas offline).

## v0.7 — Mapa estratégico e domínio territorial

- Três visualizações: **Terreno**, **Domínio** (ilustrações com fronteiras e áreas disputadas) e **Político** (cores de domínio em destaque). A visão mundial permite observar os 48 × 36 campos e 12 setores nomeados. A influência não equivale à posse de uma aldeia e não altera movimentos, produção ou combate.
- Cada casa tem uma área calculada a partir da distância, dos pontos de edifícios e dos níveis de castelo. Campos de água não ocupados ficam fora da contagem, aldeias neutras são terras livres e o campo de uma aldeia de casa sempre pertence à sua casa no mapa. A influência de uma casa usa seu maior valor local.
- Resumo de influência por casa, terras livres e zonas disputadas, estatísticas por setor, filtros por casa/ameaças/favoritos e ordenação por distância, nome ou pontos. Campos livres podem abrir diretamente a criação de aldeias pelo Admin.
- Rotas de ofensivas, espionagem, reforços e retornos, com ícones que avançam junto com as missões, filtros e lista de movimentações. Histórico dos últimos 150 eventos territoriais gerados a partir desta versão (conquista, mudança administrativa e fundação/povoamento).
- **Admin / Configurações → Mapa e território:** alternar influência, surgimento automático e povoamento progressivo; ajustar raio-base (6 campos), margem de disputa (18%) e raio de fronteira (5 campos). O castelo amplia o raio-base em até 3 campos. O povoamento progressivo só opera quando o surgimento automático está ativado; novos assentamentos priorizam posições afastadas dos existentes, dentro do raio de fronteira. Em **Admin → Mundo → Povoar o mapa**, também é possível escolher um setor específico.
- Mantém a chave de salvamento, coordenadas, aldeias, especializações, filas, regras e demais dados anteriores. O histórico territorial não é reconstruído retroativamente. O mapa mantém o tamanho anterior; a expansão ocorre por ocupação e aumento da influência.

Teste adicional: `node tests/territory.test.js`.

## v0.8 — Sala de guerra e combate estratégico

- **Exército → Simulador de batalhas**, também acessível pelo alvo no mapa: teste ataque, saque e conquista, exércitos personalizados, tecnologias, ferreiro, hospital, torre, muralha, castelo, lealdade, formação, alvo de cerco e sorte. A cópia de dados de qualquer aldeia é uma ferramenta explícita de Admin, não uma espionagem. Usa o mesmo cálculo puro das batalhas reais, sem enviar tropas, pagar custos, avançar tempo ou salvar os dados do cenário. O resultado real pode variar se a situação ou as regras mudarem durante a viagem.
- As 12 unidades agora têm uma classe de ataque (infantaria, distância, cavalaria ou cerco), função e defesa específica contra cada classe, ponderada pela parcela de poder ofensivo. Os valores efetivos aparecem em **Configurações → Combate** e no guia de tropas. A intensidade é ajustável (100% por padrão; 0% equivale à defesa base).
- Formações: equilibrada (sem bônus), assalto (+15% ataque e +15% baixas próprias em vitória), cautelosa (−10% ataque e −20% baixas próprias em vitória), cerco (−8% ataque e +35% poder de cerco). A sorte aleatória é opcional (desligada por padrão; amplitude padrão ±10%). As regras em vigor são aplicadas na chegada; os rivais usam formação equilibrada.
- A conquista de aldeias ocupadas exige reduzir a lealdade a zero. Cada comandante sobrevivente reduz 35 pontos por vitória, recuperados a 2 pontos por hora de simulação. Aldeias neutras continuam com conquista imediata por padrão (opção independente). Um comandante é consumido somente na mudança de proprietário e a lealdade reinicia em 100%. Tropas defensoras sobreviventes evacuam instantaneamente para outra aldeia da antiga casa, se existir; caso contrário são perdidas. Não passam ao novo dono. A defesa da última aldeia do jogador e as demais proteções da IA continuam valendo.
- Catapultas e trebuchets podem selecionar um edifício para demolir após vitória em ataque ou conquista, se o cerco estiver ativado. Cada 10 pontos (1 por catapulta, 2 por trebuchet sobrevivente, com modificador da formação) remove um nível, até 5 níveis por padrão, preservando castelo nível 1. Aríetes e as demais armas também rompem muralhas. Saques não causam dano permanente. Filas do edifício danificado têm níveis-alvo ajustados para respeitar o nível atual, mantendo custo e prazo já pagos; armazéns danificados limitam os recursos à nova capacidade.
- Relatórios apresentam poder, composição, formação, sorte, lealdade, danos, baixas, recuperação e sobreviventes por unidade. Relatórios antigos preservados continuam no formato anterior.
- **Admin / Configurações → Combate:** todas as chaves, multiplicadores, intensidade da especialização, limites de sorte e cerco, perda e recuperação da lealdade. **Admin → Aldeias → Lealdade:** ajuste de 0 a 100% ou restauração imediata. As opções booleanas também estão em Regras da partida.
- A chave do save continua a mesma. Aldeias anteriores iniciam o novo atributo em 100%, missões antigas mantêm tropas e prazos e recebem formação equilibrada; as novas regras valem para batalhas ainda não resolvidas.

Testes adicionais: `node tests/combat.test.js` (especializações, formações, sorte, simulação e resolução, cerco, conquistas graduais, recuperação, evacuação, pausa, migração).

## v0.9 — Gestão do reino

- **Reino > Visão geral** centraliza as aldeias próprias: pontos, estoques e lotação, tropas presentes, filas e planos; pesquisa, ordenação, filtros e seleção persistente durante a navegação.
- **Grupos**: crie até 50 agrupamentos nomeados e coloridos; uma aldeia pode pertencer a vários. Não altera o mapa nem a posse de uma aldeia. Aldeias perdidas são retiradas dos grupos.
- **Ordens em lote**: construção, treinamento e pesquisa nas aldeias escolhidas, com resultado e motivo individual. As ordens são pagas e usam as filas/requisitos existentes; uma falha não cancela as ordens válidas.
- **Logística**: transfere madeira, pedra, ferro, comida e ouro entre aldeias próprias e envia reforços pelas regras militares existentes. Por padrão cada nível de Mercado fornece dois mercadores, cada um transporta 1.000 recursos somados e viaja a 20 campos/hora antes dos modificadores de pesquisa/velocidade mundial. A carga sai do estoque ao enviar. Só é entregue a uma aldeia própria com espaço; o excedente volta, mantendo os mercadores ocupados até o retorno. Se a origem for perdida, o retorno se direciona a outra aldeia própria; sem aldeia ou espaço os recursos remanescentes são perdidos e registrados. Comboios podem ser recolhidos durante a ida. Rotas, relatórios e histórico mostram a movimentação.
- **Automação**: desativada globalmente por padrão; habilite o sistema e salve planos por aldeia. Metas de edifícios e tropas (incluindo fila), reserva por recurso, destino e limite de excedentes. Cada ciclo pode adicionar uma construção, um lote de recrutamento e um transporte por aldeia; respeita requisitos, recursos, espaço, capacidade mercantil e limites. O envio considera cargas já em trânsito. O intervalo inicial é de 120 segundos; o processamento da automação offline fica limitado às últimas 24 horas, como a IA. Não gera tropas ou edifícios gratuitamente.
- **Configurações/Admin > Gestão e logística**: controle ao vivo regras, capacidade dos mercadores, velocidade, intervalo, quantidade de aldeias por ciclo, lote máximo de tropas; inspecione histórico e conclua etapas de comboios pelo Admin. Alterar capacidade e velocidade específica de mercadores afeta novas rotas; a opção de recalcular prazos ao alterar a velocidade mundial também se aplica aos comboios existentes.
- Migração transparente de saves anteriores; mantém a chave de armazenamento, dados das aldeias e regras existentes. Sem tribos ou diplomacia nesta versão.

Verificação: `node tests/management.test.js` (logística, migração, grupos, ordens, automação e pausa); `node tests/ui-smoke.test.js` (interfaces e fluxos integrados).

## v1.0 — Tribos e diplomacia (etapa v0.6)

- Nova aba **Tribos**: relações entre a casa do jogador, Casa de Vargan e Ordem de Brumaforte; painel de afinidade de −100 a +100, matriz de relações, propostas pendentes e crônicas.
- **Tribos**: funde com nome, sigla, cor e lema; convide casas existentes, expulse membros, transfira liderança, saia ou dissolva. Um membro só pode pertencer a uma tribo. Uma tribo reúne casas, não altera a propriedade das aldeias. Ao sair, a liderança é transferida para outro membro se preciso, e uma trégua protege os antigos membros. Ranking soma aldeias, pontos e tropas presentes dos integrantes.
- **Relações mútuas**: sem tratado é a condição inicial, preservando as ofensivas das versões anteriores; guerra pode ser declarada unilateralmente. Pactos de não agressão, alianças e tréguas bloqueiam ataque, saque, conquista e espionagem. Casas da mesma tribo são aliadas. Ao encerrar pacto/aliança, uma trégua de 6 horas (configurável) entra em vigor. Trégua expira para sem tratado. Há regra opcional para exigir guerra declarada entre casas; não se aplica a aldeias bárbaras/de bônus neutras.
- **Missões** validam diplomacia na partida e na chegada. Se a relação na chegada não permitir a missão, as tropas voltam sem atacar ou se transferir. Reforços para outra casa aliada são uma transferência permanente para o destinatário, não guarnições emprestadas. A IA pode socorrer aliados usando sua lógica existente de reforço e evita alvos protegidos por acordos.
- **Negociação**: por padrão, Embaixada nível 1 em qualquer aldeia da casa é necessária para fundar tribo, apresentar propostas (exceto trégua) e oferecer ouro. A IA responde a propostas após 120 segundos de simulação. Avaliação determinística considera afinidade, força relativa, personalidade, agressividade e tipo de acordo; limite mínimo configurável. Presentes transferem ouro real para um armazém rival com espaço; por padrão, 100 ouro por ponto de afinidade, até +20 por presente. Ofensivas e espionagem reduzem afinidade, tratados aceitos melhoram.
- **Iniciativa diplomática da IA** é opcional e desativada inicialmente. Quando ativa junto à IA, rivais podem iniciar propostas entre si e para o jogador, incluindo convites se liderarem tribos. Ofertas recebidas pelo jogador requerem resposta manual e expiram (12 horas padrão); as demais são avaliadas pela IA. Sem novos jogadores reais ou novas casas independentes.
- **Admin / Configurações > Diplomacia** permite ativar/desativar cada mecânica, mudar nível mínimo, prazos, frequência da IA, intervalo de propostas, aceitação e custo de afinidade. Pode forçar tratados, editar afinidade, fundar/editar/dissolver tribos, associar/remover casas, trocar lideranças e decidir propostas. Para forçar guerra entre membros da mesma tribo, remova a associação primeiro. Parâmetros de novos prazos afetam novos acordos/propostas; pausa suspende os prazos ativos e desligar diplomacia suspende suas proteções e seus prazos, preservando dados.
- **Mapa diplomático** usa cores de relação e filtros de aliadas, tratados e guerra, sem alterar o território físico. Relatórios têm filtro Diplomacia e o guia explica Embaixada, pactos e as regras vigentes.
- Compatível com os saves anteriores, mantendo a chave local. A etapa planejada para v0.6 foi implementada após v0.9 e a versão de distribuição foi numerada v1.0.

Verificação: `node tests/diplomacy.test.js` e `node tests/ui-smoke.test.js`, além dos testes das versões anteriores.
