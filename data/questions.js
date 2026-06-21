const questions = [
  /*
   * Arquitetura de Sistemas — bloco legado desativado.
   * Estas 20 questões sem ID e sem tipo foram substituídas pela coleção auditada
   * as-001 a as-100 abaixo. Alguns registros também extrapolavam o PDF-base.
   *
  {
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Modelos de desenvolvimento",
    difficulty: "média",
    question: "Um projeto possui requisitos estáveis, bem definidos desde o início e com pouca chance de mudança. Qual modelo é o mais coerente com esse cenário?",
    options: [
      "Modelo Espiral, por priorizar riscos em ciclos",
      "Modelo Cascata, por organizar fases sequenciais",
      "Modelo Incremental, por exigir entregas parciais",
      "Modelo Iterativo, por revisar continuamente cada entrega"
    ],
    answer: 1,
    explanation: "O Cascata é indicado quando os requisitos estão bem definidos e o trabalho pode seguir fases sequenciais."
  },
  {
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Modelo Espiral",
    difficulty: "fácil",
    question: "Qual característica diferencia principalmente o modelo Espiral nos materiais?",
    options: [
      "Documentação somente ao final do projeto",
      "Entrega de uma única versão completa",
      "Análise de riscos em cada ciclo",
      "Ausência de planejamento entre iterações"
    ],
    answer: 2,
    explanation: "O Espiral combina iterações com identificação e tratamento de riscos em cada ciclo."
  },
  {
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Modelo Incremental",
    difficulty: "média",
    question: "Uma empresa quer disponibilizar primeiro o cadastro e depois acrescentar relatórios e pagamentos em versões funcionais. Qual ideia está sendo aplicada?",
    options: [
      "Entrega incremental de funcionalidades",
      "Centralização em repositório",
      "Refinamento sem implementação",
      "Modelo Cascata sem retroalimentação"
    ],
    answer: 0,
    explanation: "O modelo Incremental entrega o sistema em partes funcionais, acrescentando recursos progressivamente."
  },
  {
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Casos de uso - include",
    difficulty: "fácil",
    question: "Em um caso de uso, 'Validar pagamento' sempre ocorre durante 'Finalizar compra'. Qual relacionamento representa essa obrigatoriedade?",
    options: [
      "Generalização",
      "extend",
      "Associação entre atores",
      "include"
    ],
    answer: 3,
    explanation: "include representa um comportamento obrigatório executado como parte do caso de uso base."
  },
  {
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Casos de uso - extend",
    difficulty: "média",
    question: "Ao realizar um saque, o cliente pode solicitar um comprovante, mas o saque funciona sem ele. Qual relacionamento é adequado?",
    options: [
      "extend, porque o comportamento é opcional",
      "include, porque todo saque exige comprovante",
      "Generalização, porque comprovante herda o saque",
      "Composição, porque os dois casos são inseparáveis"
    ],
    answer: 0,
    explanation: "extend acrescenta comportamento opcional ou condicionado ao caso de uso base."
  },
  {
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Casos de uso - generalização",
    difficulty: "média",
    question: "'Pagar com PIX' e 'Pagar com cartão' herdam o comportamento de 'Realizar pagamento'. Que relação UML descreve isso?",
    options: [
      "include",
      "Generalização",
      "extend",
      "Refinamento"
    ],
    answer: 1,
    explanation: "Na generalização, elementos especializados herdam o comportamento de um elemento mais geral."
  },
  {
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Requisitos funcionais",
    difficulty: "fácil",
    question: "Qual alternativa descreve um requisito funcional?",
    options: [
      "O sistema deve responder em até dois segundos",
      "O sistema deve permanecer disponível 99,9% do tempo",
      "O sistema deve gerar um relatório diário de matrículas",
      "O sistema deve utilizar comunicação criptografada"
    ],
    answer: 2,
    explanation: "Gerar um relatório é uma ação ou serviço que o sistema deve executar, portanto é funcional."
  },
  {
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Requisitos não funcionais",
    difficulty: "média",
    question: "Por que 'o sistema deve estar disponível 99% do tempo' é classificado como requisito não funcional?",
    options: [
      "Porque descreve uma restrição de disponibilidade do sistema",
      "Porque define uma tela que o usuário deverá acessar",
      "Porque especifica uma operação de cadastro",
      "Porque representa um caso de uso opcional"
    ],
    answer: 0,
    explanation: "Disponibilidade é uma qualidade ou restrição aplicada ao comportamento do sistema, não uma função."
  },
  {
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "MVC - Controller",
    difficulty: "média",
    question: "No MVC, qual componente interpreta a ação do usuário, aciona a lógica e seleciona a resposta a ser exibida?",
    options: [
      "View",
      "Repositório",
      "Model",
      "Controller"
    ],
    answer: 3,
    explanation: "O Controller recebe eventos, conversa com o Model e encaminha o resultado para a View."
  },
  {
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "MVC - Model",
    difficulty: "fácil",
    question: "Em uma aplicação MVC, onde devem ficar os dados e as regras de negócio?",
    options: [
      "No Controller",
      "No Model",
      "Na View",
      "No ator do caso de uso"
    ],
    answer: 1,
    explanation: "O Model encapsula dados, operações internas e regras de negócio da aplicação."
  },
  {
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "MVC - fluxo",
    difficulty: "difícil",
    question: "Qual sequência representa o fluxo apresentado nos materiais quando o usuário envia uma ação em uma aplicação MVC?",
    options: [
      "Model → View → Controller → Model",
      "Controller → View → Model → Controller",
      "View → Controller → Model → View",
      "View → Model → Controller → Model"
    ],
    answer: 2,
    explanation: "A interação começa na View, passa pelo Controller e pelo Model, e o resultado volta a ser exibido pela View."
  },
  {
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Arquitetura em camadas",
    difficulty: "média",
    question: "Qual característica pertence à arquitetura em camadas?",
    options: [
      "Separação de responsabilidades entre camadas que oferecem e consomem serviços",
      "Armazenamento obrigatório de todos os dados em um único núcleo",
      "Criação de casos de uso apenas por generalização",
      "Mistura da interface com as regras de negócio"
    ],
    answer: 0,
    explanation: "A arquitetura em camadas busca separar responsabilidades e manter dependências organizadas."
  },
  {
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Arquitetura de repositório",
    difficulty: "média",
    question: "Um sistema integra subsistemas por meio de dados mantidos em um núcleo comum e centralizado. Qual estilo está sendo descrito?",
    options: [
      "MVC",
      "Arquitetura em camadas",
      "Cliente-servidor",
      "Repositório ou blackboard"
    ],
    answer: 3,
    explanation: "O estilo de repositório ou blackboard organiza a integração ao redor de dados centralizados."
  },
  {
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Componentes - encapsulamento",
    difficulty: "fácil",
    question: "O cliente de um componente conhece sua interface, mas não precisa conhecer sua implementação interna. Que princípio é esse?",
    options: [
      "Generalização",
      "Encapsulamento",
      "Incremento",
      "Monitoramento"
    ],
    answer: 1,
    explanation: "Encapsulamento oculta os detalhes internos e expõe apenas a especificação necessária para uso."
  },
  {
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Componentes - reusabilidade",
    difficulty: "média",
    question: "Um módulo de autenticação é utilizado em diferentes aplicações sem ser refeito. Qual propriedade está em destaque?",
    options: [
      "Reusabilidade",
      "Acoplamento elevado",
      "Centralização de dados",
      "Refinamento de interface"
    ],
    answer: 0,
    explanation: "Reusabilidade é a possibilidade de empregar o mesmo componente em diferentes sistemas ou contextos."
  },
  {
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Escopo da arquitetura",
    difficulty: "difícil",
    question: "Qual atividade está fora do foco principal da arquitetura de sistemas, segundo os materiais?",
    options: [
      "Definir a organização estrutural do sistema",
      "Tomar decisões técnicas de alto nível",
      "Projetar detalhadamente cada componente individual",
      "Estabelecer relações entre os principais componentes"
    ],
    answer: 2,
    explanation: "O projeto detalhado de componentes pertence ao design detalhado; a arquitetura trabalha em nível estrutural."
  },
  {
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Gerenciamento de processos",
    difficulty: "média",
    question: "A qual grupo de processos pertence o termo de abertura que autoriza formalmente um projeto?",
    options: [
      "Planejamento",
      "Execução",
      "Encerramento",
      "Iniciação"
    ],
    answer: 3,
    explanation: "O termo de abertura é um produto do grupo de Iniciação e autoriza formalmente o projeto."
  },
  {
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Monitoramento e controle",
    difficulty: "média",
    question: "Durante o projeto, a equipe acompanha o progresso, identifica desvios e define ações corretivas. Qual grupo de processos realiza esse trabalho?",
    options: [
      "Monitoramento e Controle",
      "Somente Execução",
      "Somente Encerramento",
      "Iniciação"
    ],
    answer: 0,
    explanation: "Monitoramento e Controle acompanha o andamento e atua sobre desvios, inclusive em paralelo à execução."
  },
  {
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Refinamento",
    difficulty: "média",
    question: "Qual é o objetivo do refinamento dos artefatos de arquitetura?",
    options: [
      "Substituir requisitos por código antes da análise",
      "Detalhar as especificações para reduzir a necessidade de inferência do desenvolvedor",
      "Eliminar interfaces dos componentes",
      "Manter regras de negócio deliberadamente abertas"
    ],
    answer: 1,
    explanation: "Refinar significa detalhar progressivamente os artefatos para que a implementação não dependa de adivinhações."
  },
  {
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Análise do fluxo",
    difficulty: "difícil",
    question: "Na estratégia de análise do fluxo apresentada nos materiais, como as operações são representadas?",
    options: [
      "Como tabelas sem relação com a ordem do processo",
      "Como atores independentes da arquitetura",
      "Como componentes ordenados segundo a sequência do fluxo",
      "Como requisitos não funcionais de desempenho"
    ],
    answer: 2,
    explanation: "A estratégia transforma as etapas do workflow em componentes organizados conforme a sequência do fluxo."
  },
   */
  /*
   * Banco de Dados — bloco legado desativado.
   * Estas 20 questões sem ID e sem tipo foram substituídas pela coleção auditada
   * bd-001 a bd-100 abaixo. O conteúdo exclusivo sobre domínio/cardinalidade e
   * WHERE/HAVING foi preservado em bd-025 e bd-072.
   *
  {
    subject: "Banco de Dados",
    biome: "Caverna dos Dados",
    topic: "História dos bancos de dados",
    difficulty: "fácil",
    question: "Por que sistemas como IDS e IMS foram classificados como bancos de dados navegacionais?",
    options: [
      "Porque o acesso exigia percorrer caminhos entre registros organizados em redes ou árvores",
      "Porque armazenavam apenas páginas Web",
      "Porque todos os dados eram documentos BSON",
      "Porque utilizavam exclusivamente tabelas relacionais"
    ],
    answer: 0,
    explanation: "Nesses sistemas, o programador precisava navegar por caminhos definidos entre os registros."
  },
  {
    subject: "Banco de Dados",
    biome: "Caverna dos Dados",
    topic: "NoSQL",
    difficulty: "fácil",
    question: "Uma aplicação armazena registros flexíveis em JSON/BSON, permitindo campos diferentes entre eles. Qual modelo NoSQL corresponde a essa descrição?",
    options: [
      "Chave-valor",
      "Colunar",
      "Documentos",
      "Grafos"
    ],
    answer: 2,
    explanation: "O modelo de documentos, exemplificado pelo MongoDB nos materiais, utiliza documentos JSON/BSON."
  },
  {
    subject: "Banco de Dados",
    biome: "Caverna dos Dados",
    topic: "Módulos do SGBD",
    difficulty: "média",
    question: "Qual componente do SGBD mantém nomes de tabelas, tipos de colunas, chaves e restrições?",
    options: [
      "Processador ou otimizador de consultas",
      "Catálogo ou dicionário de dados",
      "Gerenciador de transações",
      "Gerenciador de armazenamento"
    ],
    answer: 1,
    explanation: "O catálogo armazena metadados, isto é, informações sobre a estrutura do banco."
  },
  {
    subject: "Banco de Dados",
    biome: "Caverna dos Dados",
    topic: "Modelo conceitual",
    difficulty: "média",
    question: "Um analista cria um DER com ALUNO, CURSO e MATRÍCULA sem escolher um SGBD. Em qual nível ele está trabalhando?",
    options: [
      "Físico",
      "Lógico",
      "Navegacional",
      "Conceitual"
    ],
    answer: 3,
    explanation: "O modelo conceitual representa o negócio em alto nível e independe de SGBD ou tecnologia."
  },
  {
    subject: "Banco de Dados",
    biome: "Caverna dos Dados",
    topic: "Modelos lógico e físico",
    difficulty: "difícil",
    question: "Qual alternativa diferencia corretamente os modelos lógico e físico conforme os materiais?",
    options: [
      "O lógico representa apenas o negócio; o físico é sempre um DER",
      "O lógico organiza os dados no modelo escolhido; o físico trata detalhes da tecnologia e armazenamento",
      "O lógico independe do modelo de dados; o físico independe da tecnologia",
      "O lógico contém somente índices; o físico contém somente entidades"
    ],
    answer: 1,
    explanation: "O lógico organiza tabelas e relações no modelo escolhido, enquanto o físico inclui detalhes concretos de implementação."
  },
  {
    subject: "Banco de Dados",
    biome: "Caverna dos Dados",
    topic: "Atributos",
    difficulty: "média",
    question: "O banco armazena a data de nascimento e calcula a idade quando necessário. Como a idade é classificada?",
    options: [
      "Atributo identificador",
      "Atributo multivalorado",
      "Atributo derivado",
      "Atributo armazenado"
    ],
    answer: 2,
    explanation: "A idade é derivada porque pode ser calculada a partir da data de nascimento armazenada."
  },
  {
    subject: "Banco de Dados",
    biome: "Caverna dos Dados",
    topic: "Entidade fraca",
    difficulty: "média",
    question: "Um APARTAMENTO só é identificado em conjunto com o PRÉDIO ao qual pertence. Como APARTAMENTO deve ser classificado?",
    options: [
      "Entidade fraca",
      "Entidade forte com identificação independente",
      "Atributo multivalorado de PRÉDIO",
      "Relacionamento sem entidade associada"
    ],
    answer: 0,
    explanation: "Uma entidade fraca depende de outra entidade para existir ou ser identificada."
  },
  {
    subject: "Banco de Dados",
    biome: "Caverna dos Dados",
    topic: "Domínio e cardinalidade",
    difficulty: "difícil",
    question: "Segundo o resumo encorpado e o caderno completo, qual associação entre domínio e cardinalidade está correta?",
    options: [
      "Domínio indica quantas entidades participam de um relacionamento",
      "Cardinalidade define os valores permitidos para um atributo",
      "Domínio e cardinalidade são sinônimos",
      "Domínio é o conjunto de valores possíveis; cardinalidade expressa associações entre entidades"
    ],
    answer: 3,
    explanation: "Esses materiais distinguem domínio como valores possíveis e cardinalidade como quantidade de associações entre entidades."
  },
  {
    subject: "Banco de Dados",
    biome: "Caverna dos Dados",
    topic: "Chave estrangeira",
    difficulty: "média",
    question: "Sem nenhuma ação referencial especial configurada, como ON DELETE CASCADE, o que normalmente ocorre ao tentar apagar um cliente referenciado por pedidos?",
    options: [
      "Os pedidos são convertidos automaticamente em documentos",
      "A exclusão é bloqueada por violação de integridade referencial",
      "O cliente é apagado e as chaves ficam sempre inválidas",
      "O SGBD transforma a chave estrangeira em chave primária"
    ],
    answer: 1,
    explanation: "Sem uma ação especial, a integridade referencial bloqueia a exclusão; ON DELETE CASCADE mudaria esse comportamento."
  },
  {
    subject: "Banco de Dados",
    biome: "Caverna dos Dados",
    topic: "DDL - ALTER TABLE",
    difficulty: "fácil",
    question: "Qual comando segue a sintaxe apresentada para adicionar a coluna email à tabela ALUNO no PostgreSQL?",
    options: [
      "ALTER DATABASE ALUNO ADD email VARCHAR(80);",
      "UPDATE TABLE ALUNO CREATE email VARCHAR(80);",
      "ALTER TABLE ALUNO ADD COLUMN email VARCHAR(80);",
      "INSERT COLUMN email VARCHAR(80) INTO ALUNO;"
    ],
    answer: 2,
    explanation: "A estrutura cobrada é ALTER TABLE nome ADD COLUMN coluna TIPO."
  },
  {
    subject: "Banco de Dados",
    biome: "Caverna dos Dados",
    topic: "NULL",
    difficulty: "fácil",
    question: "Qual condição seleciona registros cujo telefone não foi informado?",
    options: [
      "telefone = NULL",
      "telefone IS NULL",
      "telefone == NULL",
      "telefone HAS NULL"
    ],
    answer: 1,
    explanation: "NULL representa ausência de valor e deve ser testado com IS NULL ou IS NOT NULL."
  },
  {
    subject: "Banco de Dados",
    biome: "Caverna dos Dados",
    topic: "ACID - Atomicidade",
    difficulty: "média",
    question: "Uma transferência deve debitar uma conta e creditar outra. Se o crédito falhar, o débito também deve ser desfeito. Qual propriedade ACID garante isso?",
    options: [
      "Atomicidade",
      "Durabilidade",
      "Isolamento",
      "Consistência"
    ],
    answer: 0,
    explanation: "Atomicidade trata a transação como tudo ou nada: todas as operações são concluídas ou desfeitas."
  },
  {
    subject: "Banco de Dados",
    biome: "Caverna dos Dados",
    topic: "ACID - Durabilidade e Isolamento",
    difficulty: "difícil",
    question: "Qual sequência relaciona corretamente as situações às propriedades ACID: (1) dados permanecem após COMMIT; (2) transações concorrentes não interferem indevidamente?",
    options: [
      "Consistência e Atomicidade",
      "Isolamento e Durabilidade",
      "Atomicidade e Consistência",
      "Durabilidade e Isolamento"
    ],
    answer: 3,
    explanation: "Durabilidade preserva o que foi confirmado; Isolamento controla a interferência entre transações concorrentes."
  },
  {
    subject: "Banco de Dados",
    biome: "Caverna dos Dados",
    topic: "LEFT JOIN",
    difficulty: "média",
    question: "NIVEL está à esquerda de um LEFT JOIN com CURSO. Que linhas são garantidas no resultado?",
    options: [
      "Somente níveis que possuem curso",
      "Todos os cursos, mesmo sem nível",
      "Todos os níveis, mesmo sem curso correspondente",
      "Apenas linhas duplicadas nas duas tabelas"
    ],
    answer: 2,
    explanation: "LEFT JOIN preserva todas as linhas da tabela localizada à esquerda."
  },
  {
    subject: "Banco de Dados",
    biome: "Caverna dos Dados",
    topic: "FULL OUTER JOIN",
    difficulty: "média",
    question: "Qual JOIN retorna todas as linhas das duas tabelas e preenche com NULL quando não existe correspondência?",
    options: [
      "FULL OUTER JOIN",
      "INNER JOIN",
      "LEFT JOIN",
      "CROSS JOIN"
    ],
    answer: 0,
    explanation: "FULL OUTER JOIN preserva ambos os lados e usa NULL onde não há par."
  },
  {
    subject: "Banco de Dados",
    biome: "Caverna dos Dados",
    topic: "GROUP BY",
    difficulty: "média",
    question: "Qual consulta conta funcionários por sexo de acordo com a regra de agrupamento dos materiais?",
    options: [
      "SELECT COUNT(*) FROM FUNCIONARIO WHERE SEXO GROUP BY SEXO;",
      "SELECT SEXO FROM FUNCIONARIO WHERE COUNT(*) > 1;",
      "SELECT SEXO, COUNT(*) FROM FUNCIONARIO;",
      "SELECT SEXO, COUNT(*) FROM FUNCIONARIO GROUP BY SEXO;"
    ],
    answer: 3,
    explanation: "A coluna não agregada presente no SELECT também deve aparecer no GROUP BY."
  },
  {
    subject: "Banco de Dados",
    biome: "Caverna dos Dados",
    topic: "WHERE e HAVING",
    difficulty: "difícil",
    question: "Em uma consulta agrupada, qual é a diferença apresentada entre WHERE e HAVING?",
    options: [
      "WHERE filtra grupos e HAVING ordena linhas",
      "WHERE filtra linhas antes do agrupamento; HAVING filtra grupos depois",
      "WHERE só funciona com NULL; HAVING só funciona com JOIN",
      "As duas cláusulas têm exatamente a mesma função"
    ],
    answer: 1,
    explanation: "WHERE atua sobre linhas antes do agrupamento, enquanto HAVING permite aplicar condições aos grupos."
  },
  {
    subject: "Banco de Dados",
    biome: "Caverna dos Dados",
    topic: "ORDER BY e EXTRACT",
    difficulty: "média",
    question: "Para ordenar aniversariantes primeiro pelo mês e depois pelo nome, qual expressão deve iniciar o ORDER BY?",
    options: [
      "COUNT(MONTH FROM data_nascimento)",
      "GROUP BY data_nascimento",
      "EXTRACT(MONTH FROM data_nascimento)",
      "WHERE MONTH = data_nascimento"
    ],
    answer: 2,
    explanation: "EXTRACT(MONTH FROM data) obtém o mês independentemente do ano."
  },
  {
    subject: "Banco de Dados",
    biome: "Caverna dos Dados",
    topic: "Operadores de conjunto",
    difficulty: "média",
    question: "Uma consulta deve retornar registros presentes na primeira lista, mas ausentes na segunda. Qual operador deve ser usado?",
    options: [
      "EXCEPT",
      "INTERSECT",
      "UNION ALL",
      "FULL OUTER JOIN"
    ],
    answer: 0,
    explanation: "EXCEPT calcula a diferença: itens da primeira consulta que não aparecem na segunda."
  },
  {
    subject: "Banco de Dados",
    biome: "Caverna dos Dados",
    topic: "Instalação do PostgreSQL",
    difficulty: "difícil",
    question: "Qual associação sobre a instalação do PostgreSQL em Unix está correta nos materiais?",
    options: [
      "make verifica dependências e --prefix executa consultas",
      "make install compila e libpq só atende ao servidor",
      "./configure prepara a compilação, make compila e libpq também atende aplicações clientes",
      "createdb gera o Makefile e psql substitui make install"
    ],
    answer: 2,
    explanation: "A sequência começa com configure e make, e a biblioteca libpq também é usada por clientes."
  },
   */
  /*
   * Comportamento Organizacional — bloco legado desativado.
   * Estas 20 questões sem ID e sem tipo foram substituídas pela coleção auditada
   * co-001 a co-100 abaixo. O bloco também continha uma questão que extrapolava
   * o conteúdo desenvolvido no PDF-base.
   *
  // Comportamento Organizacional
  {
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Inteligência emocional",
    difficulty: "fácil",
    question: "Qual descrição corresponde à inteligência emocional nos materiais?",
    options: [
      "Evitar emoções em qualquer decisão profissional",
      "Reconhecer, compreender e gerenciar emoções próprias e alheias",
      "Convencer outras pessoas por meio do cargo",
      "Manter o mesmo comportamento em todas as situações"
    ],
    answer: 1,
    explanation: "Inteligência emocional envolve perceber e administrar emoções próprias e também compreender as dos outros."
  },
  {
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Empatia",
    difficulty: "média",
    question: "Uma gestora escuta o relato de um funcionário com interesse legítimo e busca compreender sua perspectiva sem julgamento. Qual componente está demonstrando?",
    options: [
      "Autoconhecimento",
      "Autocontrole",
      "Habilidades sociais",
      "Empatia"
    ],
    answer: 3,
    explanation: "Empatia é compreender a perspectiva e as emoções do outro sem julgamento automático."
  },
  {
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Automotivação",
    difficulty: "média",
    question: "Após perder o entusiasmo por uma tarefa, uma pessoa relembra sua importância e os motivos internos para concluí-la. Que habilidade está usando?",
    options: [
      "Automotivação",
      "Poder de recompensa",
      "Autoridade tradicional",
      "Filtro da mensagem"
    ],
    answer: 0,
    explanation: "Automotivação é sustentar o esforço por objetivos e razões internas."
  },
  {
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Gestão emocional sob pressão",
    difficulty: "média",
    question: "Diante de sobrecarga e prazos apertados, qual resposta é considerada emocionalmente inteligente?",
    options: [
      "Ignorar a pressão e continuar sem reorganizar o trabalho",
      "Culpar a equipe para reduzir a responsabilidade pessoal",
      "Reconhecer a pressão, priorizar tarefas e planejar pausas",
      "Abandonar as tarefas mais difíceis sem comunicar ninguém"
    ],
    answer: 2,
    explanation: "Os materiais recomendam reconhecer a situação, reorganizar prioridades e cuidar da energia."
  },
  {
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Feedback",
    difficulty: "média",
    question: "Qual atitude transforma um feedback crítico em oportunidade de aprendizagem?",
    options: [
      "Analisar os pontos recebidos e aplicar melhorias viáveis",
      "Evitar futuros feedbacks para preservar a motivação",
      "Descartar qualquer crítica que gere desconforto",
      "Responder imediatamente antes de refletir"
    ],
    answer: 0,
    explanation: "O feedback é aproveitado quando a pessoa reflete e avalia como implementar melhorias."
  },
  {
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Adaptabilidade",
    difficulty: "fácil",
    question: "Qual atitude demonstra adaptabilidade em um ambiente de mudanças constantes?",
    options: [
      "Preservar rotinas mesmo quando deixam de funcionar",
      "Evitar experiências novas até que sejam obrigatórias",
      "Resistir às mudanças para manter estabilidade",
      "Investir continuamente em aprendizagem e desenvolvimento"
    ],
    answer: 3,
    explanation: "Adaptabilidade é fortalecida por aprendizagem contínua e disposição para ajustar comportamentos."
  },
  {
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Cultura de inovação",
    difficulty: "média",
    question: "Qual prática favorece uma cultura organizacional de inovação?",
    options: [
      "Isolar o conhecimento dentro de cada área",
      "Promover transferência de conhecimento entre pessoas e equipes",
      "Evitar colaboração para preservar especializações",
      "Manter processos imutáveis independentemente dos resultados"
    ],
    answer: 1,
    explanation: "Os materiais relacionam inovação à aprendizagem e à circulação de conhecimento entre pessoas e áreas."
  },
  {
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Percepção seletiva",
    difficulty: "média",
    question: "Um profissional considera apenas as partes de uma mensagem que confirmam suas crenças anteriores. Qual fenômeno está ocorrendo?",
    options: [
      "Percepção seletiva",
      "Filtro da mensagem",
      "Escuta ativa",
      "Retroação"
    ],
    answer: 0,
    explanation: "Percepção seletiva filtra o que a pessoa percebe com base em suas referências; não é a distorção de uma mensagem ao repassá-la."
  },
  {
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Escuta ativa",
    difficulty: "média",
    question: "Qual comportamento melhor representa escuta ativa?",
    options: [
      "Preparar uma resposta enquanto o colega ainda fala",
      "Interromper para corrigir detalhes secundários",
      "Ouvir com atenção, sem prejulgar, buscando entender o interlocutor",
      "Selecionar apenas informações alinhadas à própria opinião"
    ],
    answer: 2,
    explanation: "Escuta ativa exige atenção plena, menos interrupção e suspensão de julgamentos precipitados."
  },
  {
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Filtro da mensagem",
    difficulty: "média",
    question: "Uma funcionária altera informações antes de repassá-las aos superiores para produzir uma impressão mais favorável. Como isso é classificado?",
    options: [
      "Retroação construtiva",
      "Percepção de autoridade",
      "Escuta ativa",
      "Filtro da mensagem"
    ],
    answer: 3,
    explanation: "O filtro da mensagem ocorre quando o conteúdo é distorcido intencionalmente ou não durante a comunicação."
  },
  {
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Tipos de poder",
    difficulty: "fácil",
    question: "Um gerente ameaça demitir quem não cumprir uma ordem. Qual base de poder está utilizando?",
    options: [
      "Poder coercitivo",
      "Poder especialista",
      "Poder de referência",
      "Poder de recompensa"
    ],
    answer: 0,
    explanation: "O poder coercitivo influencia por ameaça, punição ou medo."
  },
  {
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Poder de referência e legítimo",
    difficulty: "difícil",
    question: "Um CEO é seguido principalmente porque inspira admiração e identificação, e não apenas por ocupar o cargo. Qual poder predomina?",
    options: [
      "Legítimo",
      "De referência",
      "Coercitivo",
      "De recompensa"
    ],
    answer: 1,
    explanation: "Poder de referência nasce da admiração e identificação; poder legítimo decorre da posição formal."
  },
  {
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Liderança liberal",
    difficulty: "fácil",
    question: "Qual estilo de liderança delega amplamente as decisões e deixa o grupo com pouco ou nenhum controle direto?",
    options: [
      "Autocrático",
      "Democrático",
      "Liberal",
      "Burocrático"
    ],
    answer: 2,
    explanation: "A liderança liberal, ou laissez-faire, concede grande autonomia e reduz o controle do líder."
  },
  {
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Estilos de liderança",
    difficulty: "média",
    question: "Qual alternativa diferencia corretamente liderança autocrática e democrática?",
    options: [
      "A autocrática decide de forma centralizada; a democrática consulta e envolve a equipe",
      "A autocrática sempre delega; a democrática evita participação",
      "A autocrática depende de tradição; a democrática depende de herança",
      "A autocrática usa somente recompensas; a democrática usa somente punições"
    ],
    answer: 0,
    explanation: "A distinção central está na concentração ou participação da equipe nas decisões."
  },
  {
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Autoridade de Weber",
    difficulty: "difícil",
    question: "Funcionários obedecem ao fundador por tradição familiar e ao diretor público pelas normas do cargo. Quais autoridades aparecem, respectivamente?",
    options: [
      "Carismática e tradicional",
      "Legal-racional e carismática",
      "Especialista e coercitiva",
      "Tradicional e legal-racional"
    ],
    answer: 3,
    explanation: "A autoridade tradicional decorre do costume; a legal-racional decorre de regras e posições formais."
  },
  {
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Liderança situacional",
    difficulty: "média",
    question: "Qual princípio define a liderança situacional apresentada no resumo ampliado?",
    options: [
      "O líder deve manter um único estilo em qualquer contexto",
      "O estilo deve se adaptar à capacidade, maturidade e situação da equipe",
      "Equipes experientes sempre exigem maior direção",
      "Delegação deve ser evitada mesmo em equipes autônomas"
    ],
    answer: 1,
    explanation: "A liderança situacional ajusta direção, apoio e delegação às condições e à maturidade da equipe."
  },
  {
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Conduta antiética",
    difficulty: "média",
    question: "Segundo os materiais, qual efeito organizacional está diretamente ligado a condutas como fraude, furto e divulgação de informações falsas?",
    options: [
      "Aumento automático da diversidade",
      "Fortalecimento da sinergia",
      "Destruição do espírito organizacional e da confiança",
      "Maior autoridade legal-racional"
    ],
    answer: 2,
    explanation: "Condutas antiéticas prejudicam o clima, a confiança e o espírito organizacional."
  },
  {
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Civilidade e diversidade",
    difficulty: "média",
    question: "Qual combinação está alinhada aos materiais?",
    options: [
      "Civilidade envolve autocontrole; diversidade exige lideranças preparadas para inclusão",
      "Civilidade significa passividade; diversidade significa homogeneização",
      "Civilidade exige evitar conflitos; diversidade separa tarefas por gênero",
      "Civilidade depende do cargo; diversidade elimina diferenças"
    ],
    answer: 0,
    explanation: "Civilidade envolve respeito e autocontrole, enquanto diversidade como valor requer inclusão e liderança preparada."
  },
  {
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Equipes de alta performance",
    difficulty: "média",
    question: "Qual conjunto reúne características de equipes de alta performance?",
    options: [
      "Desconfiança, liderança sempre centralizada e rigidez",
      "Competição interna, pouca aprendizagem e isolamento",
      "Visão compartilhada, adaptação e aprendizagem contínua",
      "Ausência de propósito, controle individual e rotina fixa"
    ],
    answer: 2,
    explanation: "Os materiais destacam propósito, flexibilidade, confiança e aprendizagem contínua."
  },
  {
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Indicadores de baixo desempenho",
    difficulty: "média",
    question: "Uma equipe apresenta clima apático, falta de iniciativa, tarefas postergadas e erros constantes. Como o conjunto deve ser interpretado?",
    options: [
      "Apenas os erros são relevantes",
      "Todos são indicadores de baixo desempenho",
      "A apatia indica alta autonomia",
      "A postergação demonstra liderança democrática"
    ],
    answer: 1,
    explanation: "O material classifica todos esses sinais como indicadores de equipes com baixo desempenho."
  },
  */
  /*
   * Engenharia de Usabilidade — bloco legado desativado.
   * Estas 20 questões sem ID e sem tipo foram substituídas pela coleção auditada
   * eu-001 a eu-100 abaixo. Alguns registros também extrapolavam o PDF-base.
   *
  {
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "ISO 9241-11",
    difficulty: "fácil",
    question: "Quais são os três resultados centrais usados na definição de usabilidade da ISO 9241-11 apresentada nos PDFs?",
    options: [
      "Eficácia, eficiência e satisfação",
      "Velocidade, acessibilidade e beleza",
      "Funcionalidade, segurança e portabilidade",
      "Memorização, consistência e controle"
    ],
    answer: 0,
    explanation: "A definição considera eficácia, eficiência e satisfação em um contexto específico de uso."
  },
  {
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Contexto de uso",
    difficulty: "média",
    question: "Por que um sistema pode ser usável para um grupo e inadequado para outro, segundo a ISO 9241-11?",
    options: [
      "Porque usabilidade depende apenas da aparência escolhida",
      "Porque todos os usuários têm os mesmos objetivos, mas equipamentos diferentes",
      "Porque usuários, objetivos e contextos de uso podem ser diferentes",
      "Porque a ISO considera somente o desempenho interno do código"
    ],
    answer: 2,
    explanation: "A usabilidade é relativa a usuários, objetivos e contextos específicos."
  },
  {
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Eficácia, eficiência e satisfação",
    difficulty: "difícil",
    question: "Em um teste, 95% concluem a tarefa, mas precisam de muitos passos e relatam cansaço. Qual leitura está correta?",
    options: [
      "Baixa eficácia, alta eficiência e alta satisfação",
      "Alta eficácia, baixa eficiência e baixa satisfação",
      "Alta eficiência, baixa eficácia e satisfação indefinida",
      "Os três componentes são necessariamente altos"
    ],
    answer: 1,
    explanation: "A maioria conclui a tarefa, mas com esforço elevado e experiência negativa."
  },
  {
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Heurísticas - visibilidade",
    difficulty: "fácil",
    question: "Após o usuário enviar um arquivo, a interface não mostra progresso nem confirmação. Qual heurística é violada?",
    options: [
      "Ajuda e documentação",
      "Compatibilidade com o mundo real",
      "Flexibilidade de uso",
      "Visibilidade do estado do sistema"
    ],
    answer: 3,
    explanation: "O sistema deve manter o usuário informado sobre o que está acontecendo."
  },
  {
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Heurísticas - mundo real",
    difficulty: "média",
    question: "Uma tela usa códigos técnicos que o público não compreende. Qual heurística recomenda linguagem familiar ao usuário?",
    options: [
      "Compatibilidade entre o sistema e o mundo real",
      "Estética e design minimalista",
      "Controle e liberdade do usuário",
      "Ajuda e documentação"
    ],
    answer: 0,
    explanation: "A interface deve falar a linguagem do usuário e evitar jargões técnicos desnecessários."
  },
  {
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Heurísticas - controle e liberdade",
    difficulty: "média",
    question: "Qual recurso aplica diretamente a heurística de controle e liberdade do usuário?",
    options: [
      "Obrigar o usuário a concluir todo fluxo iniciado",
      "Oferecer cancelar, voltar ou desfazer uma ação",
      "Ocultar ações para reduzir escolhas",
      "Substituir palavras familiares por códigos"
    ],
    answer: 1,
    explanation: "Saídas de emergência, cancelar e desfazer devolvem controle ao usuário."
  },
  {
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Heurísticas - consistência",
    difficulty: "média",
    question: "O mesmo ícone salva em uma tela e exclui em outra. Qual heurística é desrespeitada?",
    options: [
      "Prevenção de erros",
      "Reconhecimento em vez de memorização",
      "Consistência e padrões",
      "Flexibilidade e eficiência"
    ],
    answer: 2,
    explanation: "Símbolos, termos e ações semelhantes devem manter significado consistente ao longo da aplicação."
  },
  {
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Heurísticas - prevenção de erros",
    difficulty: "média",
    question: "Qual heurística procura evitar problemas antes que ocorram, como validar os dados e impedir o envio de um formulário inválido?",
    options: [
      "Prevenção de erros",
      "Controle e liberdade do usuário",
      "Visibilidade do estado do sistema",
      "Ajuda e documentação"
    ],
    answer: 0,
    explanation: "Prevenção de erros atua antes do problema, eliminando condições que favorecem ações inválidas."
  },
  {
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Heurísticas - reconhecimento",
    difficulty: "média",
    question: "Uma interface mantém comandos importantes visíveis em vez de exigir que o usuário decore códigos. Qual heurística orienta essa decisão?",
    options: [
      "Memorização em vez de reconhecimento",
      "Reconhecimento em vez de memorização",
      "Ajuda e documentação apenas",
      "Estética maximalista"
    ],
    answer: 1,
    explanation: "Opções visíveis reduzem a carga de memória e favorecem o reconhecimento."
  },
  {
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Heurísticas - mensagens de erro",
    difficulty: "média",
    question: "Uma operação falha e exibe apenas 'ERR_CODE_402'. Qual melhoria corresponde à heurística de recuperação de erros?",
    options: [
      "Remover a mensagem para não preocupar o usuário",
      "Exibir o mesmo código em fonte maior",
      "Enviar o usuário diretamente à documentação geral",
      "Explicar o problema em linguagem clara e indicar como corrigi-lo"
    ],
    answer: 3,
    explanation: "Mensagens de erro devem ser compreensíveis, indicar a causa e ajudar na recuperação."
  },
  {
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "IHC e Engenharia de Software",
    difficulty: "média",
    question: "Qual diferença de foco é apresentada entre IHC e Engenharia de Software?",
    options: [
      "IHC foca apenas banco de dados; Engenharia de Software foca telas",
      "IHC e Engenharia de Software estudam somente o interior do sistema",
      "IHC foca a interação nas fronteiras; Engenharia de Software também trata a construção interna",
      "IHC trata apenas hardware; Engenharia de Software trata apenas usuários"
    ],
    answer: 2,
    explanation: "Nos materiais, IHC enfatiza a interação usuário-sistema, enquanto Engenharia de Software olha a construção interna."
  },
  {
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Ergonomia em IHC",
    difficulty: "média",
    question: "Qual situação pertence à ergonomia em IHC conforme os PDFs?",
    options: [
      "Organizar controles, legibilidade e esforço cognitivo da interface",
      "Definir exclusivamente pausas para exercícios físicos",
      "Escolher o material das cadeiras do escritório",
      "Reduzir a jornada de trabalho da equipe de desenvolvimento"
    ],
    answer: 0,
    explanation: "A ergonomia em IHC trata de boas práticas que melhoram a interação com a interface."
  },
  {
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Brainstorming",
    difficulty: "fácil",
    question: "Durante a fase inicial de brainstorming, como as ideias devem ser tratadas?",
    options: [
      "Somente ideias tecnicamente aprovadas são registradas",
      "As ideias são geradas sem crítica inicial e avaliadas depois",
      "Cada ideia deve receber orçamento antes de ser anotada",
      "O facilitador elimina imediatamente propostas incomuns"
    ],
    answer: 1,
    explanation: "Brainstorming separa a geração livre de ideias da avaliação e filtragem posterior."
  },
  {
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Prototipação - baixa fidelidade",
    difficulty: "fácil",
    question: "Qual é uma vantagem central do protótipo de baixa fidelidade em papel?",
    options: [
      "Reproduzir exatamente o desempenho final",
      "Eliminar a necessidade de testes com usuários",
      "Permitir exploração barata, colaboração e mudanças rápidas",
      "Validar toda a infraestrutura do sistema"
    ],
    answer: 2,
    explanation: "Protótipos simples são rápidos, baratos e favorecem feedback antes de investir no produto final."
  },
  {
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Prototipação - alta fidelidade",
    difficulty: "média",
    question: "Quando um protótipo de alta fidelidade é mais apropriado segundo os materiais?",
    options: [
      "Quando se deseja testar uma experiência próxima do produto real",
      "Quando nenhuma interação precisa ser simulada",
      "Quando a equipe quer apenas anotar ideias sem fluxo",
      "Quando o design deve permanecer abstrato e sem detalhes"
    ],
    answer: 0,
    explanation: "A alta fidelidade aproxima aparência e interação do produto final, permitindo testes mais realistas."
  },
  {
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Objetos de interação",
    difficulty: "média",
    question: "Qual conjunto contém apenas objetos de interação conforme a classificação dos materiais?",
    options: [
      "Parágrafo, título e rótulo estático",
      "Janela, texto e título",
      "Parágrafo, botão e texto informativo",
      "Caixa de mensagem, combo box e barra de ferramentas"
    ],
    answer: 3,
    explanation: "Esses elementos permitem ao usuário acessar ou manipular conteúdo diretamente."
  },
  {
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Avaliação de usabilidade",
    difficulty: "difícil",
    question: "Qual alternativa diferencia ensaio de interação e inspeção?",
    options: [
      "Ensaio usa somente especialistas; inspeção exige usuários reais",
      "Ensaio observa usuários em tarefas; inspeção examina a interface por regras ou heurísticas",
      "Ensaio avalia código; inspeção mede somente desempenho do servidor",
      "Os dois métodos dependem obrigatoriamente dos mesmos participantes"
    ],
    answer: 1,
    explanation: "O ensaio envolve usuários executando tarefas; a inspeção pode ser feita por avaliadores especializados."
  },
  {
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "W3C, WAI e WCAG",
    difficulty: "difícil",
    question: "Qual associação está correta?",
    options: [
      "WCAG é a organização; W3C é uma tecnologia assistiva",
      "WAI pune sites; WCAG controla dispositivos físicos",
      "W3C produz recomendações, WAI é a iniciativa de acessibilidade e WCAG reúne diretrizes para conteúdo Web",
      "W3C e WCAG são sinônimos de leitor de tela"
    ],
    answer: 2,
    explanation: "Os materiais distinguem a organização W3C, a iniciativa WAI e as diretrizes WCAG."
  },
  {
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Tecnologias assistivas",
    difficulty: "média",
    question: "Qual conjunto é formado apenas por tecnologias assistivas citadas nos PDFs?",
    options: [
      "Leitor de tela, ampliador de tela e joystick adaptado",
      "Monitor de alta resolução, impressora e roteador",
      "Teclado convencional, servidor e banco de dados",
      "Framework Web, compilador e editor de texto"
    ],
    answer: 0,
    explanation: "Leitores, ampliadores e dispositivos alternativos de apontamento apoiam pessoas com deficiência."
  },
  {
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Barreiras de acessibilidade",
    difficulty: "média",
    question: "Qual classificação está correta?",
    options: [
      "Buraco na calçada é tecnológico; site sem teclado é urbanístico",
      "Preconceito é tecnológico; falta de rampa é atitudinal",
      "Site sem leitor de tela é atitudinal; exclusão é urbanística",
      "Falta de rampa é urbanística; site inacessível é tecnológico; preconceito é atitudinal"
    ],
    answer: 3,
    explanation: "Os materiais separam obstáculos físicos, limitações tecnológicas e comportamentos discriminatórios."
  },
   */
  /*
   * Estrutura de Dados — bloco legado desativado.
   * Estas 20 questões sem ID e sem tipo foram substituídas pela coleção auditada
   * ed-001 a ed-100 abaixo. Algumas também extrapolavam o conteúdo do PDF-base.
   *
  {
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Formatação com printf",
    difficulty: "fácil",
    question: "Qual será a parte numérica exibida por printf(\"%.2f\", 3.14159)?",
    options: [
      "3.1",
      "3.14159",
      "3.14",
      "3.141590"
    ],
    answer: 2,
    explanation: "%.2f formata o número de ponto flutuante com duas casas decimais."
  },
  {
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Variáveis em C",
    difficulty: "média",
    question: "Qual alternativa diferencia corretamente uma variável global de uma local?",
    options: [
      "A global é declarada fora das funções; a local possui escopo restrito à função ou bloco",
      "A global só existe durante uma chamada; a local persiste por toda a execução",
      "A global precisa ser um array; a local precisa ser uma struct",
      "As duas possuem sempre o mesmo escopo e duração"
    ],
    answer: 0,
    explanation: "Variáveis globais ficam disponíveis ao programa; variáveis locais pertencem ao escopo em que foram declaradas."
  },
  {
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Modularização",
    difficulty: "fácil",
    question: "O que significa modularizar um programa segundo os materiais?",
    options: [
      "Concentrar todo o código em uma única função",
      "Eliminar chamadas entre partes do programa",
      "Converter todas as variáveis em globais",
      "Decompor o programa em funções ou subprogramas menores"
    ],
    answer: 3,
    explanation: "A modularização divide o programa em unidades menores, favorecendo manutenção e reutilização."
  },
  {
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Struct em C",
    difficulty: "média",
    question: "Por que uma struct com campos x, y e z do tipo float é adequada para representar uma posição 3D?",
    options: [
      "Porque uma struct armazena apenas caracteres",
      "Porque agrupa campos relacionados em um tipo composto",
      "Porque transforma automaticamente os valores em uma fila",
      "Porque impede o acesso individual aos campos"
    ],
    answer: 1,
    explanation: "Struct reúne campos com significado próprio dentro de uma única estrutura composta."
  },
  {
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Pilha com array",
    difficulty: "média",
    question: "Em uma pilha com array, topo inicia em -1 e a capacidade é MAX. Quando ela está cheia?",
    options: [
      "topo == 0",
      "topo == MAX",
      "topo == MAX - 1",
      "topo == -1"
    ],
    answer: 2,
    explanation: "MAX - 1 é o último índice válido do array; -1 representa a pilha vazia."
  },
  {
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Operações em pilha",
    difficulty: "média",
    question: "Após push(5), push(15), push(25), pop(), push(35), qual valor é retornado por peek()?",
    options: [
      "35",
      "25",
      "15",
      "5"
    ],
    answer: 0,
    explanation: "pop remove 25; depois 35 é inserido e passa a ocupar o topo consultado por peek."
  },
  {
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Aplicações de pilha",
    difficulty: "fácil",
    question: "Por que o recurso de desfazer comandos utiliza uma pilha?",
    options: [
      "Porque o primeiro comando deve ser removido primeiro",
      "Porque todos os comandos são removidos juntos",
      "Porque a pilha mantém os comandos em ordem alfabética",
      "Porque o último comando executado deve ser o primeiro desfeito"
    ],
    answer: 3,
    explanation: "Desfazer segue LIFO: o último comando inserido no histórico é o primeiro removido."
  },
  {
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Fila - FIFO",
    difficulty: "fácil",
    question: "Qual comportamento define uma fila?",
    options: [
      "O último elemento inserido é sempre o primeiro removido",
      "O primeiro elemento inserido é o primeiro removido",
      "O menor elemento é removido primeiro",
      "A remoção ocorre em posição aleatória"
    ],
    answer: 1,
    explanation: "Fila utiliza FIFO: First In, First Out."
  },
  {
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Fila circular",
    difficulty: "média",
    question: "Qual expressão atualiza o índice fim em uma fila circular de tamanho MAX?",
    options: [
      "fim = fim + MAX",
      "fim = MAX - 1",
      "fim = (fim + 1) % MAX",
      "fim = inicio - 1"
    ],
    answer: 2,
    explanation: "O operador módulo faz o índice retornar ao início após alcançar o fim do array."
  },
  {
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Fila e pilha",
    difficulty: "difícil",
    question: "Os elementos [1, 2, 3, 4] saem de uma fila, entram em uma pilha e depois são removidos da pilha para uma nova fila. Qual é a ordem final?",
    options: [
      "[1, 2, 3, 4]",
      "[2, 1, 4, 3]",
      "[4, 3, 2, 1]",
      "[3, 4, 1, 2]"
    ],
    answer: 2,
    explanation: "A passagem pela pilha inverte a ordem, pois ela remove primeiro o último elemento recebido."
  },
  {
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Listas encadeadas",
    difficulty: "média",
    question: "Qual diferença entre listas simplesmente e duplamente encadeadas está de acordo com os PDFs?",
    options: [
      "A simples possui próximo; a dupla possui próximo e anterior",
      "A simples sempre permite percurso reverso; a dupla nunca permite",
      "A simples usa dois ponteiros por nó; a dupla usa um",
      "A dupla exige que os nós sejam contíguos na memória"
    ],
    answer: 0,
    explanation: "A lista dupla mantém referências para o próximo e o anterior, permitindo percurso nos dois sentidos."
  },
  {
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Bubble Sort",
    difficulty: "média",
    question: "Um algoritmo compara repetidamente elementos vizinhos e troca os que estão fora de ordem. Qual algoritmo é esse?",
    options: [
      "Merge Sort",
      "Selection Sort",
      "Quick Sort",
      "Bubble Sort"
    ],
    answer: 3,
    explanation: "Bubble Sort compara pares adjacentes e faz os maiores elementos 'borbulharem' para o fim."
  },
  {
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Algoritmos de ordenação",
    difficulty: "difícil",
    question: "Qual associação entre comportamento e algoritmo está correta?",
    options: [
      "Selection Sort escolhe um pivô e particiona a lista",
      "Insertion Sort desloca elementos para inserir a chave na parte já ordenada",
      "Bubble Sort divide a lista ao meio e faz merge",
      "Merge Sort seleciona repetidamente o menor elemento"
    ],
    answer: 1,
    explanation: "Insertion Sort mantém uma parte ordenada e insere cada novo elemento em sua posição correta."
  },
  {
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Merge Sort",
    difficulty: "média",
    question: "Qual combinação de tempo e espaço caracteriza o Merge Sort nos materiais?",
    options: [
      "O(n²) em todos os casos e O(1) de espaço",
      "O(n) no pior caso e nenhum espaço auxiliar",
      "O(n log n) e O(n) de espaço auxiliar",
      "O(log n) no pior caso e O(n²) de espaço"
    ],
    answer: 2,
    explanation: "Merge Sort mantém tempo O(n log n), mas normalmente precisa de vetor auxiliar O(n)."
  },
  {
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Quick Sort",
    difficulty: "difícil",
    question: "Quando o Quick Sort pode atingir O(n²), conforme os materiais?",
    options: [
      "Quando as escolhas de pivô geram partições muito desequilibradas",
      "Sempre que a entrada possui mais de dois elementos",
      "Somente quando usa memória auxiliar O(n)",
      "Quando a lista é dividida igualmente em cada etapa"
    ],
    answer: 0,
    explanation: "O pior caso ocorre quando o pivô produz divisões desequilibradas, como escolher repetidamente um extremo."
  },
  {
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Hash - chaining",
    difficulty: "média",
    question: "Em uma tabela hash com chaining, o que acontece quando duas chaves chegam ao mesmo índice?",
    options: [
      "A segunda chave substitui obrigatoriamente a primeira",
      "As chaves ficam em uma estrutura encadeada associada ao índice",
      "A tabela é convertida em árvore binária completa",
      "A segunda chave sempre vai para o índice zero"
    ],
    answer: 1,
    explanation: "Chaining mantém os elementos que colidiram em uma lista ligada ao mesmo índice."
  },
  {
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Hash - open addressing",
    difficulty: "média",
    question: "Como a sondagem linear trata uma colisão em open addressing?",
    options: [
      "Cria uma lista em cada índice ocupado",
      "Descarta a chave que provocou a colisão",
      "Reordena toda a tabela com Bubble Sort",
      "Procura sequencialmente a próxima posição livre"
    ],
    answer: 3,
    explanation: "Na sondagem linear, a busca continua pelas posições seguintes até encontrar espaço."
  },
  {
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Função hash",
    difficulty: "média",
    question: "Por que uma função hash deve distribuir as chaves de maneira uniforme?",
    options: [
      "Para garantir que toda busca percorra a tabela inteira",
      "Para transformar a tabela em uma fila circular",
      "Para reduzir colisões e preservar acesso médio próximo de O(1)",
      "Para manter as chaves obrigatoriamente em ordem alfabética"
    ],
    answer: 2,
    explanation: "Uma boa distribuição reduz colisões, evitando a degradação das operações da tabela."
  },
  {
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "BST - busca e inserção",
    difficulty: "média",
    question: "Ao inserir um valor menor que o nó atual em uma Árvore Binária de Busca, qual caminho deve ser seguido?",
    options: [
      "Subárvore esquerda",
      "Subárvore direita",
      "Raiz da árvore, sem comparação",
      "Primeiro nó folha disponível"
    ],
    answer: 0,
    explanation: "Na BST, valores menores ficam à esquerda e valores maiores ficam à direita."
  },
  {
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "BST - travessia",
    difficulty: "média",
    question: "Qual travessia visita os valores de uma BST em ordem crescente?",
    options: [
      "Raiz → direita → esquerda",
      "Esquerda → raiz → direita",
      "Direita → esquerda → raiz",
      "Raiz → esquerda → direita"
    ],
    answer: 1,
    explanation: "A travessia em ordem visita primeiro a esquerda, depois a raiz e então a direita."
  },
   */
  {
    id: "bd-001",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Modelos NoSQL",
    type: "conceitual",
    difficulty: "média",
    question: "Qual distinção conceitual entre os modelos de documentos e chave-valor está de acordo com o material?",
    options: [
      "Documentos organizam registros em JSON/BSON, enquanto chave-valor usa pares simples de chave e valor",
      "Documentos agrupam dados exclusivamente por colunas, enquanto chave-valor usa nós e arestas",
      "Documentos exigem tabelas relacionais, enquanto chave-valor exige um DER",
      "Documentos e chave-valor são nomes diferentes para o mesmo modelo de armazenamento"
    ],
    answer: 0,
    explanation: "O modelo de documentos utiliza estruturas como JSON/BSON; o modelo chave-valor trabalha com pares simples."
  },
  {
    id: "bd-002",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Modelos NoSQL",
    type: "conceitual",
    difficulty: "fácil",
    question: "Como os modelos NoSQL colunar e de grafos se diferenciam no resumo?",
    options: [
      "O colunar usa pares chave-valor, e o de grafos armazena documentos BSON",
      "O colunar usa nós e arestas, e o de grafos agrupa valores por colunas",
      "O colunar trabalha com colunas agrupadas, e o de grafos representa nós e arestas",
      "O colunar e o de grafos dependem obrigatoriamente de tabelas com chave estrangeira"
    ],
    answer: 2,
    explanation: "O material associa o modelo colunar a colunas agrupadas e o modelo de grafos a nós e arestas."
  },
  {
    id: "bd-003",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Catálogo do SGBD",
    type: "conceitual",
    difficulty: "fácil",
    question: "Por que o conteúdo do catálogo do SGBD é classificado como metadado?",
    options: [
      "Porque contém somente os valores inseridos pelos usuários nas tabelas",
      "Porque descreve estruturas como nomes de tabelas e tipos de colunas",
      "Porque guarda exclusivamente cópias de segurança das transações",
      "Porque substitui as chaves primárias durante as consultas"
    ],
    answer: 1,
    explanation: "Metadados descrevem a estrutura do banco, como tabelas, colunas, tipos, chaves e restrições."
  },
  {
    id: "bd-004",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Otimizador de consultas",
    type: "conceitual",
    difficulty: "fácil",
    question: "Qual afirmação sobre o momento de atuação do otimizador de consultas corresponde ao PDF?",
    options: [
      "Ele atua somente depois que a consulta termina de executar",
      "Ele armazena metadados após a compilação da consulta",
      "Ele separa comandos SQL durante a execução do programa de aplicação",
      "Ele otimiza a consulta antes da compilação, e não depois dela"
    ],
    answer: 3,
    explanation: "O resumo afirma que o otimizador atua antes da compilação da consulta."
  },
  {
    id: "bd-005",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Níveis de modelagem",
    type: "conceitual",
    difficulty: "difícil",
    question: "Qual sequência representa corretamente o aumento de dependência tecnológica entre os níveis de modelagem?",
    options: [
      "Físico independente de tecnologia; lógico independente de SGBD; conceitual dependente do armazenamento",
      "Lógico independente de SGBD; físico dependente apenas do negócio; conceitual dependente da tecnologia",
      "Conceitual independente de SGBD; lógico dependente do SGBD; físico dependente de tecnologia específica",
      "Conceitual dependente do disco; físico independente de tecnologia; lógico limitado ao DER"
    ],
    answer: 2,
    explanation: "O conceitual é o mais independente; o lógico considera o SGBD; o físico considera a tecnologia específica."
  },
  {
    id: "bd-006",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Modelo conceitual",
    type: "conceitual",
    difficulty: "média",
    question: "O que justifica DER e UML aparecerem como notações do modelo conceitual no material?",
    options: [
      "Representam uma visão de alto nível do negócio sem exigir a escolha de um SGBD",
      "Definem diretamente como os dados serão gravados no disco",
      "São usados apenas para escolher entre UNION e INTERSECT",
      "Substituem a necessidade de entidades, atributos e relacionamentos"
    ],
    answer: 0,
    explanation: "O modelo conceitual descreve o negócio em alto nível e permanece independente do SGBD."
  },
  {
    id: "bd-007",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Modelo lógico",
    type: "conceitual",
    difficulty: "média",
    question: "Por que os modelos relacional, hierárquico e de rede são associados ao nível lógico no PDF?",
    options: [
      "Porque descrevem apenas requisitos de negócio sem considerar um SGBD",
      "Porque organizam logicamente os dados conforme o SGBD, sem definir a tecnologia física",
      "Porque especificam exclusivamente os diretórios de instalação do PostgreSQL",
      "Porque representam somente os arquivos gravados no disco"
    ],
    answer: 1,
    explanation: "O nível lógico depende do SGBD adotado, mas ainda não detalha a tecnologia física de armazenamento."
  },
  {
    id: "bd-008",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Modelo físico",
    type: "conceitual",
    difficulty: "difícil",
    question: "Qual característica define o nível físico conforme a classificação apresentada no resumo?",
    options: [
      "Ser uma visão do negócio totalmente independente de tecnologia",
      "Usar apenas DER e UML para representar entidades",
      "Depender do SGBD, mas nunca da tecnologia de armazenamento",
      "Descrever como os dados ficam armazenados e depender de tecnologia específica"
    ],
    answer: 3,
    explanation: "O nível físico trata do armazenamento dos dados e depende da tecnologia utilizada."
  },
  {
    id: "bd-009",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Atributos armazenados e derivados",
    type: "conceitual",
    difficulty: "fácil",
    question: "Em relação à origem do valor, qual diferença separa um atributo armazenado de um derivado?",
    options: [
      "O armazenado aceita vários valores, e o derivado aceita somente um",
      "O armazenado é guardado diretamente, e o derivado é calculado a partir de outro atributo",
      "O armazenado identifica a entidade, e o derivado sempre funciona como chave estrangeira",
      "O armazenado pertence ao modelo conceitual, e o derivado pertence apenas ao modelo físico"
    ],
    answer: 1,
    explanation: "O valor armazenado é registrado no banco; o derivado é obtido por cálculo usando outro atributo."
  },
  {
    id: "bd-010",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Atributos multivalorados",
    type: "conceitual",
    difficulty: "fácil",
    question: "Qual propriedade distingue um atributo multivalorado de um monovalorado?",
    options: [
      "O multivalorado precisa ser calculado, enquanto o monovalorado precisa ser uma chave",
      "O multivalorado pertence a uma entidade fraca, enquanto o monovalorado pertence a uma forte",
      "O multivalorado pode assumir mais de um valor, enquanto o monovalorado admite apenas um",
      "O multivalorado armazena metadados, enquanto o monovalorado armazena comandos SQL"
    ],
    answer: 2,
    explanation: "A diferença está na quantidade de valores permitidos para uma ocorrência da entidade."
  },
  {
    id: "bd-011",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Atributos complexos",
    type: "conceitual",
    difficulty: "difícil",
    question: "Quando um atributo é classificado como complexo segundo o material?",
    options: [
      "Quando reúne as características de atributo composto e multivalorado",
      "Quando é calculado e também identifica unicamente a entidade",
      "Quando aponta para a chave primária de outra tabela",
      "Quando pode assumir somente um valor indivisível"
    ],
    answer: 0,
    explanation: "O resumo define o atributo complexo como composto e multivalorado ao mesmo tempo."
  },
  {
    id: "bd-012",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Atributo identificador",
    type: "conceitual",
    difficulty: "fácil",
    question: "Qual é a função conceitual de um atributo identificador?",
    options: [
      "Permitir vários valores para a mesma ocorrência",
      "Calcular valores a partir de outros atributos",
      "Descrever a tecnologia física do banco",
      "Identificar unicamente uma ocorrência da entidade"
    ],
    answer: 3,
    explanation: "O atributo identificador distingue cada ocorrência da entidade e é associado à chave primária."
  },
  {
    id: "bd-013",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Entidades fracas",
    type: "conceitual",
    difficulty: "média",
    question: "Qual combinação caracteriza uma entidade fraca na definição apresentada?",
    options: [
      "Possui chave própria e não participa de relacionamentos",
      "Não possui chave própria e depende de outra entidade para existir",
      "Possui somente atributos derivados e multivalorados",
      "Existe de forma independente, mas não pode ter atributos"
    ],
    answer: 1,
    explanation: "A entidade fraca não tem identificação própria completa e depende de uma entidade forte."
  },
  {
    id: "bd-014",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Entidades e atributos",
    type: "conceitual",
    difficulty: "média",
    question: "Por que a classificação Federal, Estadual ou Municipal é tratada como atributo de ESTRADA no exemplo do PDF?",
    options: [
      "Porque toda classificação precisa ser uma chave estrangeira",
      "Porque ESTRADA é obrigatoriamente uma entidade fraca",
      "Porque a classificação descreve uma propriedade da estrada, sem exigir três entidades separadas",
      "Porque atributos só podem existir no modelo físico"
    ],
    answer: 2,
    explanation: "A classificação qualifica cada estrada e, por isso, é modelada como atributo da entidade ESTRADA."
  },
  {
    id: "bd-015",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Integridade referencial",
    type: "conceitual",
    difficulty: "fácil",
    question: "Qual relação existe entre chave estrangeira e integridade referencial?",
    options: [
      "A chave estrangeira aponta para a chave primária de outra tabela e estabelece um vínculo controlado",
      "A chave estrangeira substitui o catálogo e passa a guardar os metadados",
      "A chave estrangeira elimina a necessidade de correspondência entre tabelas",
      "A chave estrangeira transforma automaticamente qualquer atributo em multivalorado"
    ],
    answer: 0,
    explanation: "A FK liga tabelas ao referenciar uma chave primária e ajuda a preservar a integridade entre os registros."
  },
  {
    id: "bd-016",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Ações referenciais",
    type: "conceitual",
    difficulty: "média",
    question: "O que precisa estar configurado para que a exclusão de uma linha referenciada remova automaticamente as linhas relacionadas?",
    options: [
      "Uma cláusula GROUP BY na tabela referenciada",
      "Um operador UNION entre as duas tabelas",
      "Uma condição IS NULL na chave primária",
      "Uma ação referencial ON DELETE CASCADE"
    ],
    answer: 3,
    explanation: "A remoção automática das linhas relacionadas ocorre quando ON DELETE CASCADE foi configurado."
  },
  {
    id: "bd-017",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Valores NULL",
    type: "conceitual",
    difficulty: "fácil",
    question: "Qual interpretação e forma de verificação de NULL correspondem ao resumo?",
    options: [
      "NULL representa zero e deve ser verificado com = 0",
      "NULL representa ausência de valor e deve ser verificado com IS NULL ou IS NOT NULL",
      "NULL representa texto vazio e deve ser verificado com = ''",
      "NULL representa uma linha excluída e deve ser verificado com EXCEPT"
    ],
    answer: 1,
    explanation: "NULL indica ausência de valor; o PDF orienta usar IS NULL e IS NOT NULL."
  },
  {
    id: "bd-018",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "ACID - Consistência e Atomicidade",
    type: "conceitual",
    difficulty: "difícil",
    question: "Qual distinção entre Consistência e Atomicidade está correta?",
    options: [
      "Consistência trata de concorrência; Atomicidade torna o COMMIT permanente",
      "Consistência torna a transação indivisível; Atomicidade mantém estados válidos",
      "Consistência leva o banco entre estados válidos; Atomicidade exige execução completa ou nenhuma execução",
      "Consistência e Atomicidade garantem apenas que consultas sejam compiladas antes da execução"
    ],
    answer: 2,
    explanation: "Consistência preserva estados válidos; Atomicidade aplica o princípio de tudo ou nada."
  },
  {
    id: "bd-019",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "ACID - Isolamento e Consistência",
    type: "conceitual",
    difficulty: "difícil",
    question: "Como Isolamento e Consistência tratam problemas diferentes em uma transação?",
    options: [
      "Isolamento evita interferência entre transações concorrentes; Consistência preserva estados válidos do banco",
      "Isolamento garante permanência após COMMIT; Consistência agrupa linhas repetidas",
      "Isolamento cria cópias de segurança; Consistência remove duplicatas de consultas",
      "Isolamento define a chave primária; Consistência define a chave estrangeira"
    ],
    answer: 0,
    explanation: "Isolamento controla a interferência concorrente, enquanto Consistência mantém a validade dos estados."
  },
  {
    id: "bd-020",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Fundamentos de JOIN",
    type: "conceitual",
    difficulty: "fácil",
    question: "Qual princípio comum permite que um JOIN combine linhas de tabelas diferentes?",
    options: [
      "A existência obrigatória de atributos multivalorados nas duas tabelas",
      "A compilação das tabelas pelo comando make",
      "A remoção prévia de todas as linhas sem correspondência",
      "Uma coluna relacionada em comum, frequentemente uma chave estrangeira ligada a uma primária"
    ],
    answer: 3,
    explanation: "JOINs combinam linhas usando uma condição entre colunas relacionadas, frequentemente FK e PK."
  },
  {
    id: "bd-021",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "INNER JOIN e FULL OUTER JOIN",
    type: "conceitual",
    difficulty: "média",
    question: "Qual comparação entre INNER JOIN e FULL OUTER JOIN está correta?",
    options: [
      "INNER JOIN preserva toda a tabela esquerda; FULL OUTER JOIN preserva somente a direita",
      "INNER JOIN retorna correspondências nas duas tabelas; FULL OUTER JOIN inclui todas e usa NULL onde não há par",
      "INNER JOIN mantém duplicatas entre consultas; FULL OUTER JOIN remove todas as duplicatas",
      "INNER JOIN e FULL OUTER JOIN retornam sempre exatamente as mesmas linhas"
    ],
    answer: 1,
    explanation: "INNER exige correspondência; FULL OUTER preserva as linhas de ambos os lados, mesmo sem par."
  },
  {
    id: "bd-022",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "LEFT JOIN e RIGHT JOIN",
    type: "conceitual",
    difficulty: "média",
    question: "Qual regra resume corretamente a diferença entre LEFT JOIN e RIGHT JOIN?",
    options: [
      "LEFT preserva apenas correspondências, enquanto RIGHT remove correspondências",
      "LEFT e RIGHT preservam sempre as duas tabelas por completo",
      "LEFT preserva todas as linhas da esquerda; RIGHT preserva todas as linhas da direita",
      "LEFT remove duplicatas, enquanto RIGHT mantém duplicatas"
    ],
    answer: 2,
    explanation: "A direção do JOIN indica qual lado terá todas as linhas preservadas no resultado."
  },
  {
    id: "bd-023",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Regra do GROUP BY",
    type: "conceitual",
    difficulty: "difícil",
    question: "Qual regra deve ser respeitada pelas colunas presentes no SELECT de uma consulta com GROUP BY?",
    options: [
      "Toda coluna do SELECT que não estiver em uma função de agregação deve aparecer no GROUP BY",
      "Toda coluna do SELECT precisa estar dentro de COUNT, mesmo a coluna agrupada",
      "As colunas do SELECT não podem aparecer no GROUP BY",
      "Somente colunas com NULL podem ser usadas no SELECT"
    ],
    answer: 0,
    explanation: "Colunas selecionadas sem agregação precisam participar do agrupamento."
  },
  {
    id: "bd-024",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Agrupamento e agregação",
    type: "conceitual",
    difficulty: "média",
    question: "Qual relação entre GROUP BY e funções como COUNT, SUM, AVG, MAX e MIN é apresentada?",
    options: [
      "GROUP BY substitui todas as funções de agregação por ORDER BY",
      "GROUP BY só pode ser utilizado quando não existe nenhuma função de agregação",
      "GROUP BY calcula valores linha a linha antes de formar grupos",
      "GROUP BY reúne linhas de mesmo valor, permitindo calcular agregações para cada grupo"
    ],
    answer: 3,
    explanation: "O agrupamento reúne valores iguais e as funções de agregação resumem cada grupo."
  },
  {
    id: "bd-025",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Domínio e cardinalidade",
    type: "conceitual",
    difficulty: "média",
    question: "Qual distinção entre domínio de atributo e cardinalidade de relacionamento está de acordo com o PDF?",
    options: [
      "Domínio indica quantas entidades participam, enquanto cardinalidade lista os valores possíveis de um atributo",
      "Domínio é o conjunto de valores que um atributo pode assumir, enquanto cardinalidade indica quantas ocorrências de entidades podem se associar",
      "Domínio identifica a chave primária, enquanto cardinalidade define o modelo físico",
      "Domínio e cardinalidade são nomes diferentes para a mesma restrição"
    ],
    answer: 1,
    explanation: "Domínio restringe os valores possíveis de um atributo; cardinalidade descreve a quantidade de associações entre ocorrências de entidades."
  },
  {
    id: "bd-026",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Aplicação de modelos NoSQL",
    type: "aplicação",
    difficulty: "média",
    question: "Um sistema precisa recuperar rapidamente um token a partir de um identificador único, usando pares simples identificador:token. Qual modelo NoSQL do PDF atende diretamente a essa necessidade?",
    options: [
      "Modelo de documentos",
      "Modelo colunar",
      "Modelo de grafos",
      "Modelo chave-valor"
    ],
    answer: 3,
    explanation: "O modelo chave-valor representa os dados como pares simples de chave e valor."
  },
  {
    id: "bd-027",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Aplicação de modelos NoSQL",
    type: "aplicação",
    difficulty: "fácil",
    question: "Uma equipe decidiu usar Cassandra para organizar informações em colunas agrupadas. Em qual modelo NoSQL essa solução se enquadra?",
    options: [
      "Documentos",
      "Colunar",
      "Grafos",
      "Chave-valor"
    ],
    answer: 1,
    explanation: "O material apresenta Cassandra como exemplo do modelo colunar."
  },
  {
    id: "bd-028",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Aplicação de modelos NoSQL",
    type: "aplicação",
    difficulty: "fácil",
    question: "Uma aplicação precisa representar conexões por meio de nós e arestas e considera utilizar Neo4j. Qual modelo deve ser escolhido?",
    options: [
      "Grafos",
      "Chave-valor",
      "Colunar",
      "Documentos"
    ],
    answer: 0,
    explanation: "Neo4j é associado ao modelo de grafos, que organiza relações por nós e arestas."
  },
  {
    id: "bd-029",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Uso do catálogo do SGBD",
    type: "aplicação",
    difficulty: "fácil",
    question: "Uma ferramenta administrativa precisa descobrir os nomes das tabelas e os tipos de suas colunas, sem consultar os registros de negócio. Qual módulo deve fornecer essas informações?",
    options: [
      "Programa de aplicação",
      "Otimizador de consultas",
      "Catálogo ou dicionário de dados",
      "Operador de conjunto"
    ],
    answer: 2,
    explanation: "O catálogo mantém os metadados que descrevem tabelas, colunas, tipos, chaves e restrições."
  },
  {
    id: "bd-030",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Aplicação dos níveis de modelagem",
    type: "aplicação",
    difficulty: "difícil",
    question: "Um projeto passa por três etapas: cria um DER sem escolher SGBD; organiza os dados no modelo relacional do SGBD escolhido; define a tecnologia de armazenamento. Qual é a ordem dos níveis?",
    options: [
      "Lógico, conceitual e físico",
      "Conceitual, lógico e físico",
      "Físico, lógico e conceitual",
      "Conceitual, físico e lógico"
    ],
    answer: 1,
    explanation: "O DER independente é conceitual; a organização conforme o SGBD é lógica; a tecnologia de armazenamento é física."
  },
  {
    id: "bd-031",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Aplicação do modelo físico",
    type: "aplicação",
    difficulty: "média",
    question: "Depois de concluir o modelo lógico, a equipe precisa decidir a tecnologia específica e como os dados ficarão armazenados. Em qual nível essa decisão deve ser registrada?",
    options: [
      "Conceitual",
      "Lógico",
      "Físico",
      "Catálogo"
    ],
    answer: 2,
    explanation: "Decisões dependentes da tecnologia e do armazenamento pertencem ao modelo físico."
  },
  {
    id: "bd-032",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Aplicação de atributos multivalorados",
    type: "aplicação",
    difficulty: "fácil",
    question: "No modelo de CLIENTE, uma mesma pessoa pode informar vários telefones. Como o atributo Telefones deve ser classificado?",
    options: [
      "Multivalorado",
      "Monovalorado",
      "Derivado",
      "Identificador"
    ],
    answer: 0,
    explanation: "O atributo é multivalorado porque pode possuir mais de um valor para o mesmo cliente."
  },
  {
    id: "bd-033",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Aplicação de atributos complexos",
    type: "aplicação",
    difficulty: "difícil",
    question: "Uma pessoa pode cadastrar vários endereços, e cada endereço contém rua, número e cidade. Segundo a classificação do PDF, como o conjunto Endereços deve ser tratado?",
    options: [
      "Como atributo apenas derivado",
      "Como atributo apenas identificador",
      "Como atributo monovalorado e indivisível",
      "Como atributo complexo, pois é composto e multivalorado"
    ],
    answer: 3,
    explanation: "Endereços completos combinam partes internas e possibilidade de múltiplos valores, formando um atributo complexo."
  },
  {
    id: "bd-034",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Aplicação de tipos de atributos",
    type: "aplicação",
    difficulty: "fácil",
    question: "Em CLIENTE, CPF aceita um único valor e Telefones pode aceitar vários. Qual classificação está correta?",
    options: [
      "CPF é derivado e Telefones é armazenado",
      "CPF é multivalorado e Telefones é monovalorado",
      "CPF é monovalorado e Telefones é multivalorado",
      "CPF é complexo e Telefones é identificador"
    ],
    answer: 2,
    explanation: "CPF é o exemplo de valor único; Telefones admite mais de um valor."
  },
  {
    id: "bd-035",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Aplicação de entidade fraca",
    type: "aplicação",
    difficulty: "média",
    question: "Ao modelar rodovias, TRECHO não possui chave própria e só existe associado a uma ESTRADA. Qual solução corresponde ao exemplo do material?",
    options: [
      "Modelar ESTRADA como fraca e TRECHO como atributo",
      "Modelar TRECHO como entidade fraca e ESTRADA como entidade forte",
      "Modelar TRECHO e ESTRADA como atributos multivalorados",
      "Eliminar ESTRADA e usar TRECHO como catálogo"
    ],
    answer: 1,
    explanation: "TRECHO depende de ESTRADA para existir e é a entidade fraca do exemplo."
  },
  {
    id: "bd-036",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Aplicação de chave estrangeira",
    type: "aplicação",
    difficulty: "fácil",
    question: "A tabela PEDIDO possui ClienteId, que aponta para a chave primária Id da tabela CLIENTE. Qual interpretação aplica corretamente o conceito do PDF?",
    options: [
      "Pedido.ClienteId é uma chave estrangeira que estabelece o vínculo com CLIENTE",
      "Cliente.Id é um atributo derivado calculado a partir de PEDIDO",
      "Pedido.ClienteId é um operador de conjunto entre as tabelas",
      "Cliente.Id transforma PEDIDO em um catálogo de metadados"
    ],
    answer: 0,
    explanation: "A coluna que referencia a chave primária de outra tabela funciona como chave estrangeira."
  },
  {
    id: "bd-037",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Aplicação de ALTER TABLE",
    type: "aplicação",
    difficulty: "fácil",
    question: "No PostgreSQL, a tabela PROFESSOR já existe e precisa receber a coluna CEP VARCHAR(9). Qual comando segue o padrão do PDF?",
    options: [
      "ALTER DATABASE PROFESSOR ADD CEP VARCHAR(9);",
      "ALTER TABLE PROFESSOR MODIFY COLUMN CEP VARCHAR(9);",
      "ALTER TABLE PROFESSOR ADD COLUMN CEP VARCHAR(9);",
      "UPDATE TABLE PROFESSOR ADD COLUMN CEP VARCHAR(9);"
    ],
    answer: 2,
    explanation: "Para adicionar uma coluna, o padrão apresentado é ALTER TABLE ... ADD COLUMN."
  },
  {
    id: "bd-038",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Aplicação de IS NOT NULL",
    type: "aplicação",
    difficulty: "fácil",
    question: "Uma consulta deve retornar somente clientes cujo telefone foi informado. Qual condição deve ser usada?",
    options: [
      "telefone != NULL",
      "telefone IS NOT NULL",
      "telefone = NULL",
      "telefone EXCEPT NULL"
    ],
    answer: 1,
    explanation: "IS NOT NULL seleciona as linhas em que o valor não está ausente."
  },
  {
    id: "bd-039",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Aplicação de Consistência",
    type: "aplicação",
    difficulty: "difícil",
    question: "Uma operação só pode terminar se o banco continuar em um estado válido, respeitando as regras existentes. Qual propriedade ACID está sendo aplicada?",
    options: [
      "Atomicidade",
      "Durabilidade",
      "Consistência",
      "Isolamento"
    ],
    answer: 2,
    explanation: "Consistência garante a passagem de um estado válido para outro estado válido."
  },
  {
    id: "bd-040",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Aplicação de Isolamento",
    type: "aplicação",
    difficulty: "difícil",
    question: "Duas transações são executadas ao mesmo tempo e não devem interferir indevidamente uma na outra. Qual propriedade deve controlar essa situação?",
    options: [
      "Consistência",
      "Isolamento",
      "Durabilidade",
      "Atomicidade"
    ],
    answer: 1,
    explanation: "Isolamento trata a execução concorrente para que uma transação não interfira na outra."
  },
  {
    id: "bd-041",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Aplicação de Durabilidade",
    type: "aplicação",
    difficulty: "fácil",
    question: "Uma alteração recebeu COMMIT e precisa permanecer registrada. Qual propriedade ACID oferece essa garantia?",
    options: [
      "Isolamento",
      "Consistência",
      "Durabilidade",
      "Atomicidade"
    ],
    answer: 2,
    explanation: "Durabilidade torna permanente a alteração confirmada por COMMIT."
  },
  {
    id: "bd-042",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Aplicação de Atomicidade",
    type: "aplicação",
    difficulty: "média",
    question: "Um cadastro exige várias alterações relacionadas e não pode aceitar apenas parte delas. Qual propriedade determina que todas sejam concluídas ou nenhuma seja aplicada?",
    options: [
      "Consistência",
      "Isolamento",
      "Durabilidade",
      "Atomicidade"
    ],
    answer: 3,
    explanation: "Atomicidade aplica o princípio de tudo ou nada à transação."
  },
  {
    id: "bd-043",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Aplicação de INNER JOIN",
    type: "aplicação",
    difficulty: "fácil",
    question: "Uma consulta entre NIVEL e CURSO deve mostrar somente os níveis que possuem curso correspondente. Qual JOIN atende ao requisito?",
    options: [
      "INNER JOIN",
      "LEFT JOIN",
      "RIGHT JOIN",
      "FULL OUTER JOIN"
    ],
    answer: 0,
    explanation: "INNER JOIN retorna apenas as linhas que possuem correspondência nas duas tabelas."
  },
  {
    id: "bd-044",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Aplicação de LEFT JOIN",
    type: "aplicação",
    difficulty: "média",
    question: "A consulta deve listar todos os cursos, inclusive os que não possuem nível associado. Qual estrutura preserva CURSO à esquerda?",
    options: [
      "FROM NIVEL N LEFT JOIN CURSO C ON N.CODIGONIVEL = C.CODIGONIVEL",
      "FROM CURSO C INNER JOIN NIVEL N ON C.CODIGONIVEL = N.CODIGONIVEL",
      "FROM CURSO C LEFT JOIN NIVEL N ON C.CODIGONIVEL = N.CODIGONIVEL",
      "FROM CURSO C INTERSECT NIVEL N ON C.CODIGONIVEL = N.CODIGONIVEL"
    ],
    answer: 2,
    explanation: "Com CURSO à esquerda do LEFT JOIN, todas as suas linhas são preservadas."
  },
  {
    id: "bd-045",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Aplicação de RIGHT JOIN",
    type: "aplicação",
    difficulty: "difícil",
    question: "Usando RIGHT JOIN, qual estrutura garante todos os níveis, inclusive aqueles sem curso associado?",
    options: [
      "FROM CURSO C RIGHT JOIN NIVEL N ON C.CODIGONIVEL = N.CODIGONIVEL",
      "FROM NIVEL N RIGHT JOIN CURSO C ON N.CODIGONIVEL = C.CODIGONIVEL",
      "FROM NIVEL N INNER JOIN CURSO C ON N.CODIGONIVEL = C.CODIGONIVEL",
      "FROM NIVEL N LEFT JOIN CURSO C ON N.CODIGONIVEL = C.CODIGONIVEL WHERE N.CODIGONIVEL IS NULL"
    ],
    answer: 0,
    explanation: "RIGHT JOIN preserva a tabela da direita; por isso, NIVEL deve ocupar esse lado."
  },
  {
    id: "bd-046",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Aplicação de HAVING",
    type: "aplicação",
    difficulty: "difícil",
    question: "Uma consulta deve contar funcionários por sexo e manter apenas grupos com COUNT(*) maior que 1. Qual opção aplica corretamente o agrupamento?",
    options: [
      "SELECT SEXO, COUNT(*) FROM FUNCIONARIO WHERE COUNT(*) > 1 GROUP BY SEXO;",
      "SELECT COUNT(*) FROM FUNCIONARIO WHERE SEXO GROUP BY SEXO HAVING COUNT(*) > 1;",
      "SELECT SEXO FROM FUNCIONARIO HAVING COUNT(*) > 1;",
      "SELECT SEXO, COUNT(*) FROM FUNCIONARIO GROUP BY SEXO HAVING COUNT(*) > 1;"
    ],
    answer: 3,
    explanation: "A coluna não agregada fica no GROUP BY, e a condição sobre COUNT(*) é aplicada com HAVING."
  },
  {
    id: "bd-047",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Aplicação de ORDER BY e EXTRACT",
    type: "aplicação",
    difficulty: "difícil",
    question: "Qual consulta seleciona alunas e as ordena primeiro pelo mês de nascimento e depois pelo nome, conforme o exemplo do PDF?",
    options: [
      "SELECT NOME, DTNASCIMENTO FROM ALUNO WHERE SEXO='F' ORDER BY DTNASCIMENTO, NOME;",
      "SELECT NOME, DTNASCIMENTO FROM ALUNO WHERE SEXO='F' ORDER BY EXTRACT(MONTH FROM DTNASCIMENTO), NOME;",
      "SELECT NOME, DTNASCIMENTO FROM ALUNO GROUP BY EXTRACT(MONTH FROM DTNASCIMENTO), NOME;",
      "SELECT NOME, DTNASCIMENTO FROM ALUNO WHERE SEXO='F' ORDER BY NOME, EXTRACT(MONTH FROM DTNASCIMENTO);"
    ],
    answer: 1,
    explanation: "EXTRACT(MONTH ...) ordena pelo mês; NOME em seguida resolve a segunda ordenação."
  },
  {
    id: "bd-048",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Aplicação de INTERSECT",
    type: "aplicação",
    difficulty: "fácil",
    question: "Duas consultas produzem listas e o resultado deve conter somente os registros presentes em ambas. Qual operador deve combiná-las?",
    options: [
      "UNION ALL",
      "EXCEPT",
      "INTERSECT",
      "FULL JOIN"
    ],
    answer: 2,
    explanation: "INTERSECT retorna somente os registros comuns aos dois resultados."
  },
  {
    id: "bd-049",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Aplicação de UNION",
    type: "aplicação",
    difficulty: "média",
    question: "Dois relatórios devem ser reunidos em um único resultado, mas registros duplicados não podem aparecer. Qual operador é adequado?",
    options: [
      "UNION ALL",
      "INTERSECT",
      "UNION",
      "EXCEPT"
    ],
    answer: 2,
    explanation: "UNION combina os resultados e remove duplicatas."
  },
  {
    id: "bd-050",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Instalação do PostgreSQL",
    type: "aplicação",
    difficulty: "fácil",
    question: "Durante a instalação do PostgreSQL em Unix, a equipe quer definir /opt/postgresql como diretório de destino. Qual comando deve ser usado nessa etapa?",
    options: [
      "make --prefix=/opt/postgresql",
      "make install --prefix=/opt/postgresql",
      "libpq --prefix=/opt/postgresql",
      "./configure --prefix=/opt/postgresql"
    ],
    answer: 3,
    explanation: "A opção --prefix é usada com ./configure para definir o diretório de instalação."
  },
  {
    id: "bd-051",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Erro comum - MongoDB",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Um aluno classifica MongoDB como chave-valor porque documentos BSON possuem campos e valores. Qual correção segue o PDF?",
    options: [
      "MongoDB é colunar, pois cada campo BSON representa uma coluna agrupada",
      "MongoDB é de grafos, pois os campos formam nós e arestas",
      "MongoDB é de documentos; chave-valor usa pares simples, como no exemplo Redis",
      "MongoDB pertence simultaneamente aos quatro modelos apresentados"
    ],
    answer: 2,
    explanation: "O material associa MongoDB a documentos JSON/BSON e Redis ao modelo chave-valor."
  },
  {
    id: "bd-052",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Comparação de modelos NoSQL",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "fácil",
    question: "Uma anotação diz que Cassandra representa nós e arestas e que Neo4j armazena colunas agrupadas. Como corrigir a troca?",
    options: [
      "Cassandra é chave-valor e Neo4j é documental",
      "Cassandra é colunar e Neo4j é de grafos",
      "Cassandra é documental e Neo4j é chave-valor",
      "Cassandra e Neo4j são ambos modelos relacionais"
    ],
    answer: 1,
    explanation: "Cassandra é o exemplo colunar; Neo4j é o exemplo baseado em grafos."
  },
  {
    id: "bd-053",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Erro comum - catálogo",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Um relatório afirma que os salários cadastrados são metadados porque ficam no catálogo do SGBD. Qual é o erro da afirmação?",
    options: [
      "O catálogo descreve estruturas como tabelas e tipos; valores de negócio não são os metadados citados",
      "O catálogo armazena somente resultados de UNION e INTERSECT",
      "Todo valor de uma tabela é automaticamente uma chave estrangeira",
      "Metadados são mantidos exclusivamente pelo otimizador após a compilação"
    ],
    answer: 0,
    explanation: "O catálogo guarda descrições da estrutura do banco, não os valores operacionais usados no exemplo."
  },
  {
    id: "bd-054",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Erro comum - programa de aplicação",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "A frase 'o programa de aplicação é pré-compilado para separar os comandos SQL' foi marcada como verdadeira. Qual avaliação corresponde ao material?",
    options: [
      "A marcação está correta para qualquer programa de aplicação",
      "A marcação está correta somente quando existe uma chave estrangeira",
      "A frase descreve o catálogo, que separa comandos antes da compilação",
      "A marcação está incorreta; o PDF afirma que essa separação é feita em tempo de execução"
    ],
    answer: 3,
    explanation: "O resumo rejeita a afirmação de pré-compilação e situa a separação dos comandos em tempo de execução."
  },
  {
    id: "bd-055",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Erro comum - otimizador",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Um resumo de aula diz que o otimizador só melhora a consulta depois da compilação. Qual ajuste deve ser feito segundo o PDF?",
    options: [
      "Trocar 'depois da compilação' por 'depois da execução'",
      "Trocar 'depois da compilação' por 'antes da compilação'",
      "Substituir o otimizador pelo catálogo, que executa as consultas",
      "Remover a otimização, pois o SGBD não possui esse módulo"
    ],
    answer: 1,
    explanation: "O material afirma explicitamente que o otimizador atua antes da compilação."
  },
  {
    id: "bd-056",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Comparação - conceitual e lógico",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Um modelo já adaptado a um SGBD específico foi chamado de conceitual porque ainda não detalha o disco. Qual é a classificação correta?",
    options: [
      "Físico, pois todo modelo dependente de SGBD já define o armazenamento",
      "Conceitual, pois a escolha do SGBD não altera o nível",
      "Lógico, pois depende do SGBD, mas não da tecnologia física",
      "Catálogo, pois todo modelo específico contém metadados"
    ],
    answer: 2,
    explanation: "O nível lógico considera o SGBD, mas permanece independente da tecnologia física."
  },
  {
    id: "bd-057",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Comparação - lógico e físico",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Um esquema relacional foi chamado de físico apenas por depender do SGBD. Qual correção evita essa confusão?",
    options: [
      "Ele é lógico; o nível físico acrescenta dependência de tecnologia e armazenamento",
      "Ele é conceitual; modelos relacionais nunca dependem de SGBD",
      "Ele é físico; qualquer modelo relacional descreve diretamente o disco",
      "Ele não pertence a nenhum nível de modelagem"
    ],
    answer: 0,
    explanation: "O modelo relacional aparece no nível lógico; o físico trata a implementação tecnológica."
  },
  {
    id: "bd-058",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Erro comum - DER e UML",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Uma equipe classificou um DER e um diagrama UML como modelos físicos. Qual alternativa corrige a classificação?",
    options: [
      "São físicos porque representam entidades antes da implementação",
      "São lógicos porque toda notação depende de um SGBD",
      "São operadores de modelagem usados apenas em JOINs",
      "São conceituais porque representam o negócio em alto nível e sem depender de SGBD"
    ],
    answer: 3,
    explanation: "DER e UML são as notações conceituais citadas no PDF."
  },
  {
    id: "bd-059",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Erro comum - atributo derivado",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "fácil",
    question: "Uma documentação chama Data de Nascimento de derivada e Idade de armazenada. Qual correção deve ser aplicada?",
    options: [
      "Os dois atributos são identificadores",
      "Data de Nascimento é armazenada e Idade é derivada",
      "Data de Nascimento é multivalorada e Idade é monovalorada",
      "Os dois atributos são complexos"
    ],
    answer: 1,
    explanation: "A data é guardada diretamente; a idade pode ser calculada a partir dela."
  },
  {
    id: "bd-060",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Erro comum - atributo multivalorado",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "fácil",
    question: "Um cliente possui três telefones, mas o atributo Telefones foi marcado como monovalorado. Qual é o diagnóstico correto?",
    options: [
      "A marcação está correta porque todos os valores pertencem ao mesmo cliente",
      "O atributo deveria ser derivado, pois telefones são calculados",
      "O atributo deveria ser multivalorado, pois admite mais de um valor",
      "O atributo deveria ser identificador, pois substitui o CPF"
    ],
    answer: 2,
    explanation: "A existência de vários telefones para uma ocorrência torna o atributo multivalorado."
  },
  {
    id: "bd-061",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Comparação - composto e complexo",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Um único endereço foi dividido em rua, número e cidade e imediatamente chamado de complexo. O que falta para atender à definição de complexo do PDF?",
    options: [
      "Também admitir múltiplos endereços, reunindo composição e multivaloração",
      "Ser usado como chave estrangeira de outra tabela",
      "Ser calculado a partir da data de nascimento",
      "Conter apenas um valor indivisível"
    ],
    answer: 0,
    explanation: "No material, complexo significa composto e multivalorado ao mesmo tempo."
  },
  {
    id: "bd-062",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Comparação - identificador e chave estrangeira",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "A matrícula de ALUNO foi chamada de chave estrangeira apenas porque identifica o aluno. Qual distinção corrige o erro?",
    options: [
      "Todo identificador é uma chave estrangeira multivalorada",
      "A matrícula é derivada; uma chave estrangeira é sempre armazenada",
      "A matrícula é um atributo complexo; uma chave estrangeira é monovalorada",
      "A matrícula funciona como identificador da entidade; uma FK aponta para a chave primária de outra tabela"
    ],
    answer: 3,
    explanation: "Identificador distingue a própria entidade; chave estrangeira cria vínculo ao referenciar outra tabela."
  },
  {
    id: "bd-063",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Erro comum - entidade fraca",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "No exemplo rodoviário, alguém marcou TRECHO como forte e ESTRADA como fraca. Por que a marcação está invertida?",
    options: [
      "Porque ESTRADA é um atributo derivado de TRECHO",
      "Porque TRECHO depende de ESTRADA e não possui chave própria",
      "Porque toda estrada precisa ter vários trechos",
      "Porque entidades fortes não podem possuir atributos"
    ],
    answer: 1,
    explanation: "TRECHO é a entidade dependente e fraca; ESTRADA é a entidade forte."
  },
  {
    id: "bd-064",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Erro comum - entidade ou atributo",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Um modelo criou três entidades chamadas FEDERAL, ESTADUAL e MUNICIPAL apenas para classificar estradas. Qual ajuste segue o exemplo do PDF?",
    options: [
      "Transformar ESTRADA em atributo das três entidades",
      "Transformar cada classificação em uma chave estrangeira obrigatória",
      "Usar Federal, Estadual ou Municipal como valores de um atributo de ESTRADA",
      "Eliminar a entidade ESTRADA e manter somente TRECHO"
    ],
    answer: 2,
    explanation: "No exemplo, a classificação é uma propriedade da estrada, não um conjunto de entidades separadas."
  },
  {
    id: "bd-065",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Pegadinha - exclusão referenciada",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "A frase 'uma linha referenciada por FK sempre é excluída junto com as relacionadas' ignora qual condição?",
    options: [
      "A exclusão automática exige ON DELETE CASCADE; por padrão, o SGBD bloqueia e gera erro",
      "A exclusão automática exige que a FK seja também um atributo derivado",
      "A exclusão automática ocorre somente após um GROUP BY",
      "A exclusão automática é o comportamento padrão de qualquer FK"
    ],
    answer: 0,
    explanation: "Sem CASCADE, a referência impede a exclusão; a remoção automática precisa ser configurada."
  },
  {
    id: "bd-066",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Erro comum - ALTER DATABASE",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "fácil",
    question: "Por que `ALTER DATABASE PROFESSOR ADD COLUMN Email VARCHAR(80);` não segue a sintaxe ensinada?",
    options: [
      "Porque Email deveria ser uma função de agregação",
      "Porque VARCHAR não pode ser usado no PostgreSQL",
      "Porque ADD COLUMN serve apenas para criar bancos completos",
      "Porque a coluna pertence a uma tabela; o comando correto começa com ALTER TABLE"
    ],
    answer: 3,
    explanation: "A alteração é na estrutura da tabela PROFESSOR, portanto deve usar ALTER TABLE."
  },
  {
    id: "bd-067",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Erro comum - MODIFY COLUMN",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Para adicionar Email no PostgreSQL, foi escrito `ALTER TABLE PROFESSOR MODIFY COLUMN Email VARCHAR(80);`. Qual correção corresponde ao PDF?",
    options: [
      "Usar UPDATE TABLE PROFESSOR CREATE Email VARCHAR(80);",
      "Usar ALTER TABLE PROFESSOR ADD COLUMN Email VARCHAR(80);",
      "Usar ALTER DATABASE PROFESSOR ADD COLUMN Email VARCHAR(80);",
      "Manter MODIFY COLUMN, pois é a forma apresentada para PostgreSQL"
    ],
    answer: 1,
    explanation: "O resumo alerta que MODIFY COLUMN é sintaxe MySQL nesse contexto e apresenta ADD COLUMN para PostgreSQL."
  },
  {
    id: "bd-068",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Erro comum - comparação com NULL",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "fácil",
    question: "Uma consulta usa `WHERE telefone = NULL` para localizar telefones ausentes. Qual substituição está correta?",
    options: [
      "WHERE telefone != NULL",
      "WHERE telefone NOT NULL",
      "WHERE telefone IS NULL",
      "WHERE telefone EXCEPT NULL"
    ],
    answer: 2,
    explanation: "NULL deve ser testado com IS NULL, e não com o operador de igualdade."
  },
  {
    id: "bd-069",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Pegadinha - Atomicidade",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "fácil",
    question: "Um estudante define Atomicidade como 'a transação pode ser desfeita a qualquer momento'. Qual é a correção?",
    options: [
      "Atomicidade significa que a transação é executada completamente ou não é executada",
      "Atomicidade significa que alterações confirmadas são permanentes",
      "Atomicidade significa que transações concorrentes não interferem",
      "Atomicidade significa que o banco sempre muda de um estado válido para outro"
    ],
    answer: 0,
    explanation: "Atomicidade é a propriedade de tudo ou nada, não uma permissão geral para desfazer a qualquer momento."
  },
  {
    id: "bd-070",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Comparação - Consistência e Durabilidade",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "A permanência de uma alteração após COMMIT foi atribuída à Consistência. Como corrigir a associação?",
    options: [
      "Permanência é Atomicidade; Consistência trata a concorrência",
      "Permanência é Isolamento; Consistência executa tudo ou nada",
      "Permanência e estados válidos são ambos garantidos apenas por Atomicidade",
      "Permanência é Durabilidade; Consistência leva o banco entre estados válidos"
    ],
    answer: 3,
    explanation: "Durabilidade preserva o que foi confirmado; Consistência preserva a validade dos estados."
  },
  {
    id: "bd-071",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Pegadinha - lado do JOIN",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Em `NIVEL N RIGHT JOIN CURSO C`, alguém afirma que todos os níveis serão preservados. Por que isso está errado?",
    options: [
      "Porque RIGHT JOIN preserva somente as linhas com correspondência",
      "Porque CURSO está à direita e é preservado; para garantir NIVEL, ele deve estar à direita ou à esquerda de um LEFT JOIN",
      "Porque RIGHT JOIN sempre preserva a tabela da esquerda",
      "Porque NIVEL e CURSO só podem ser combinados com INTERSECT"
    ],
    answer: 1,
    explanation: "RIGHT JOIN preserva o lado direito; nessa escrita, o lado preservado é CURSO."
  },
  {
    id: "bd-072",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Comparação - WHERE e HAVING",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Um aluno afirma que WHERE e HAVING filtram os dados no mesmo momento de uma consulta agrupada. Qual correção está de acordo com o PDF?",
    options: [
      "WHERE filtra grupos após a agregação, enquanto HAVING filtra linhas antes dela",
      "WHERE e HAVING são equivalentes, mas HAVING só pode ser usado sem GROUP BY",
      "WHERE filtra linhas antes do agrupamento, enquanto HAVING permite filtrar os grupos, inclusive por resultados agregados",
      "WHERE serve apenas para testar NULL, enquanto HAVING serve apenas para ordenar grupos"
    ],
    answer: 2,
    explanation: "WHERE atua sobre as linhas antes do agrupamento; HAVING aplica condições aos grupos formados e pode usar resultados de agregação."
  },
  {
    id: "bd-073",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Erro comum - ordenação por mês",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Uma consulta usa `ORDER BY DTNASCIMENTO, NOME`, mas o requisito é ordenar primeiro pelo mês de nascimento. Qual ajuste é necessário?",
    options: [
      "Usar ORDER BY EXTRACT(MONTH FROM DTNASCIMENTO), NOME",
      "Usar GROUP BY DTNASCIMENTO, NOME",
      "Usar ORDER BY NOME, DTNASCIMENTO IS NULL",
      "Usar INTERSECT(MONTH FROM DTNASCIMENTO), NOME"
    ],
    answer: 0,
    explanation: "EXTRACT(MONTH FROM ...) obtém o mês usado como primeiro critério de ordenação."
  },
  {
    id: "bd-074",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Comparação - JOIN e operador de conjunto",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Uma tabela de revisão colocou FULL JOIN na mesma categoria de UNION, INTERSECT e EXCEPT. Qual correção deve ser feita?",
    options: [
      "Mover INTERSECT para a categoria de funções de agregação",
      "Mover UNION para a categoria de atributos multivalorados",
      "Manter a classificação, pois todos são operadores de conjunto",
      "Retirar FULL JOIN da lista, pois ele é um tipo de JOIN, não um operador de conjunto"
    ],
    answer: 3,
    explanation: "O PDF diferencia FULL JOIN dos operadores de conjunto UNION, INTERSECT e EXCEPT."
  },
  {
    id: "bd-075",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Erro comum - libpq",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "fácil",
    question: "A afirmação 'libpq é necessária apenas para compilar o servidor PostgreSQL' aparece como uma pegadinha. Por que ela é incorreta?",
    options: [
      "Porque libpq serve apenas para gerar o Makefile",
      "Porque libpq também é utilizada por aplicações clientes",
      "Porque libpq substitui os comandos make e make install",
      "Porque libpq é um modelo NoSQL de documentos"
    ],
    answer: 1,
    explanation: "O material informa que libpq também atende aplicações clientes, não apenas a compilação do servidor."
  },
  {
    id: "bd-076",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "História dos bancos de dados",
    type: "simulado_prova",
    difficulty: "média",
    question: "Considere as afirmações: I. Nos anos 1950-60, bancos navegacionais organizavam dados em redes e árvores. II. Em 1970, Edgar Codd propôs o modelo relacional. III. A partir dos anos 2000, bancos NoSQL cresceram para cenários de Big Data. Quais estão corretas?",
    options: [
      "Apenas I",
      "Apenas I e II",
      "Apenas II e III",
      "I, II e III"
    ],
    answer: 3,
    explanation: "As três afirmações reproduzem a sequência histórica apresentada no material."
  },
  {
    id: "bd-077",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Modelos NoSQL",
    type: "simulado_prova",
    difficulty: "média",
    question: "Uma prova pede associar MongoDB, Redis, Cassandra e Neo4j aos respectivos modelos de armazenamento. Qual sequência está correta?",
    options: [
      "Chave-valor, documentos, grafos e colunar",
      "Documentos, chave-valor, colunar e grafos",
      "Documentos, colunar, chave-valor e grafos",
      "Grafos, chave-valor, documentos e colunar"
    ],
    answer: 1,
    explanation: "MongoDB usa documentos; Redis, chave-valor; Cassandra, colunas agrupadas; e Neo4j, nós e arestas."
  },
  {
    id: "bd-078",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Módulos do SGBD",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Analise: I. O catálogo armazena metadados do banco. II. O programa de aplicação é pré-compilado para separar os comandos SQL antes da execução. III. O otimizador atua antes da compilação. Segundo o material, quais afirmações estão corretas?",
    options: [
      "Apenas I",
      "Apenas II",
      "Apenas I e III",
      "I, II e III"
    ],
    answer: 2,
    explanation: "I e III estão corretas; o material afirma que a separação do SQL ocorre em tempo de execução, não por pré-compilação."
  },
  {
    id: "bd-079",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Níveis de modelagem de dados",
    type: "simulado_prova",
    difficulty: "média",
    question: "Sobre os níveis de modelagem, avalie: I. O conceitual oferece visão de alto nível e independe de SGBD e tecnologia. II. O lógico depende do SGBD específico, mas independe da tecnologia física. III. O físico descreve como os dados ficam armazenados e depende da tecnologia. Qual alternativa está correta?",
    options: [
      "I, II e III",
      "Apenas I e II",
      "Apenas I e III",
      "Apenas II e III"
    ],
    answer: 0,
    explanation: "As três descrições correspondem à distinção entre os níveis conceitual, lógico e físico no PDF."
  },
  {
    id: "bd-080",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Notações dos modelos de dados",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Um projeto apresenta três artefatos: um DER, uma representação pelo modelo relacional e uma definição em XML. Em quais níveis eles são classificados, nessa ordem, segundo o material?",
    options: [
      "Lógico, físico e conceitual",
      "Físico, conceitual e lógico",
      "Conceitual, lógico e físico",
      "Conceitual, físico e lógico"
    ],
    answer: 2,
    explanation: "O PDF associa DER ao nível conceitual, o modelo relacional ao lógico e XML ao físico."
  },
  {
    id: "bd-081",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Classificação de atributos",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Em um cadastro de aluno, a data de nascimento é guardada, a idade é calculada, vários telefones podem ser informados e a matrícula identifica unicamente o aluno. Como esses atributos são classificados, na ordem apresentada?",
    options: [
      "Derivado, armazenado, monovalorado e complexo",
      "Armazenado, identificador, multivalorado e derivado",
      "Monovalorado, derivado, complexo e armazenado",
      "Armazenado, derivado, multivalorado e identificador"
    ],
    answer: 3,
    explanation: "Data de nascimento é armazenada; idade, derivada; telefones, multivalorados; e matrícula, identificadora."
  },
  {
    id: "bd-082",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Entidade fraca e classificação",
    type: "simulado_prova",
    difficulty: "média",
    question: "No modelo de estradas, considere: I. TRECHO pode ser entidade fraca dependente de ESTRADA. II. Federal, Estadual ou Municipal deve ser representado como atributo de ESTRADA. III. ESTRADA é fraca porque depende de TRECHO. Quais afirmações estão corretas?",
    options: [
      "Apenas I",
      "Apenas I e II",
      "Apenas II e III",
      "I, II e III"
    ],
    answer: 1,
    explanation: "TRECHO depende de ESTRADA, que é a entidade forte; a classificação da estrada é um atributo."
  },
  {
    id: "bd-083",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Chave estrangeira e exclusão",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Analise as afirmações: I. Uma chave estrangeira aponta para a chave primária de outra tabela. II. Ela estabelece vínculo e ajuda a garantir integridade referencial. III. Por padrão, excluir uma linha referenciada elimina automaticamente as linhas relacionadas. Quais estão corretas?",
    options: [
      "Apenas I e II",
      "Apenas I e III",
      "Apenas II e III",
      "I, II e III"
    ],
    answer: 0,
    explanation: "I e II estão corretas; por padrão, a exclusão referenciada gera erro, e a remoção automática exige ON DELETE CASCADE."
  },
  {
    id: "bd-084",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "DDL com ALTER TABLE",
    type: "simulado_prova",
    difficulty: "fácil",
    question: "Qual comando adiciona corretamente a coluna Email, com até 80 caracteres, à tabela PROFESSOR?",
    options: [
      "ALTER DATABASE PROFESSOR ADD Email VARCHAR(80);",
      "ALTER TABLE PROFESSOR MODIFY COLUMN Email VARCHAR(80);",
      "ALTER TABLE PROFESSOR ADD COLUMN Email VARCHAR(80);",
      "ALTER COLUMN PROFESSOR ADD TABLE Email VARCHAR(80);"
    ],
    answer: 2,
    explanation: "A forma indicada no material é ALTER TABLE, seguida de ADD COLUMN e da definição da nova coluna."
  },
  {
    id: "bd-085",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Consulta de valores NULL",
    type: "simulado_prova",
    difficulty: "média",
    question: "Um relatório deve listar primeiro clientes sem telefone e, em outra consulta, clientes com telefone informado. Quais condições devem ser usadas, respectivamente?",
    options: [
      "telefone = NULL e telefone != NULL",
      "telefone IS NULL e telefone IS NOT NULL",
      "telefone IS NOT NULL e telefone IS NULL",
      "telefone = IS NULL e telefone <> IS NULL"
    ],
    answer: 1,
    explanation: "Valores ausentes são testados com IS NULL; valores presentes, com IS NOT NULL."
  },
  {
    id: "bd-086",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Propriedades ACID",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Associe as garantias: (1) tudo ou nada; (2) passagem de um estado válido para outro; (3) transações concorrentes não interferem; (4) alteração permanente após COMMIT. Qual sequência de propriedades ACID corresponde a 1, 2, 3 e 4?",
    options: [
      "Consistência, Atomicidade, Durabilidade e Isolamento",
      "Atomicidade, Isolamento, Consistência e Durabilidade",
      "Durabilidade, Consistência, Isolamento e Atomicidade",
      "Atomicidade, Consistência, Isolamento e Durabilidade"
    ],
    answer: 3,
    explanation: "A sequência é Atomicidade, Consistência, Isolamento e Durabilidade."
  },
  {
    id: "bd-087",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Interpretação das propriedades ACID",
    type: "simulado_prova",
    difficulty: "média",
    question: "Avalie: I. Atomicidade significa que a transação pode ser desfeita em qualquer momento, mesmo após sua confirmação. II. Consistência leva o banco de um estado válido para outro válido. III. Durabilidade torna permanente uma alteração confirmada por COMMIT. Quais estão corretas?",
    options: [
      "Apenas I e II",
      "Apenas I e III",
      "Apenas II e III",
      "I, II e III"
    ],
    answer: 2,
    explanation: "II e III estão corretas; atomicidade é a execução completa ou a não execução da transação."
  },
  {
    id: "bd-088",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Resultado de LEFT JOIN",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "A tabela NIVEL possui os códigos 1, 2 e 3. CURSO possui cursos ligados apenas aos níveis 1 e 3. Em `NIVEL N LEFT JOIN CURSO C ON N.CODIGONIVEL = C.CODIGONIVEL`, o que necessariamente ocorre?",
    options: [
      "Os três níveis aparecem, e o nível 2 fica com dados de CURSO nulos",
      "Apenas os níveis 1 e 3 aparecem, pois possuem correspondência",
      "Todos os cursos aparecem, mas o nível 2 é eliminado",
      "Somente o nível 2 aparece, acompanhado pelos cursos sem nível"
    ],
    answer: 0,
    explanation: "LEFT JOIN preserva todas as linhas da tabela à esquerda; sem curso correspondente, as colunas da direita ficam NULL."
  },
  {
    id: "bd-089",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Equivalência entre JOINs",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Qual consulta preserva todos os níveis, sendo equivalente à intenção de usar `NIVEL LEFT JOIN CURSO`?",
    options: [
      "NIVEL INNER JOIN CURSO",
      "NIVEL RIGHT JOIN CURSO",
      "CURSO LEFT JOIN NIVEL",
      "CURSO RIGHT JOIN NIVEL"
    ],
    answer: 3,
    explanation: "No RIGHT JOIN, todas as linhas da tabela à direita são preservadas; por isso NIVEL deve ficar à direita."
  },
  {
    id: "bd-090",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Comparação de resultados de JOIN",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "A tabela A contém as chaves 1 e 2; a tabela B contém 2 e 3. Considerando junção pela chave, quais resultados descrevem corretamente INNER JOIN e FULL OUTER JOIN?",
    options: [
      "INNER retorna 1 e 2; FULL retorna apenas 2 e 3",
      "INNER retorna apenas 2; FULL reúne 1, 2 e 3",
      "INNER reúne 1, 2 e 3; FULL retorna apenas 2",
      "INNER retorna apenas 1; FULL retorna apenas 3"
    ],
    answer: 1,
    explanation: "A chave 2 é a única correspondência; o FULL OUTER JOIN também preserva as chaves sem par dos dois lados."
  },
  {
    id: "bd-091",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Características dos JOINs",
    type: "simulado_prova",
    difficulty: "média",
    question: "Considere: I. INNER JOIN retorna somente correspondências das duas tabelas. II. RIGHT JOIN preserva todas as linhas da tabela direita. III. FULL OUTER JOIN inclui linhas dos dois lados e usa NULL quando não há correspondência. Quais estão corretas?",
    options: [
      "I, II e III",
      "Apenas I e II",
      "Apenas I e III",
      "Apenas II e III"
    ],
    answer: 0,
    explanation: "As três afirmações descrevem corretamente os resultados desses tipos de JOIN."
  },
  {
    id: "bd-092",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Agrupamento e agregação",
    type: "simulado_prova",
    difficulty: "média",
    question: "Sobre GROUP BY, analise: I. Reúne linhas com valores iguais. II. Pode ser usado com COUNT, SUM, AVG, MAX e MIN. III. Uma coluna selecionada sem agregação deve aparecer no GROUP BY. Quais estão corretas?",
    options: [
      "Apenas I",
      "Apenas I e II",
      "Apenas II e III",
      "I, II e III"
    ],
    answer: 3,
    explanation: "As três afirmações correspondem às regras de agrupamento descritas no PDF."
  },
  {
    id: "bd-093",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Correção de consulta agregada",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Deseja-se exibir os sexos que aparecem mais de uma vez em FUNCIONARIO. Qual consulta corrige o uso inadequado de `WHERE COUNT(*) > 1`?",
    options: [
      "SELECT SEXO, COUNT(*) FROM FUNCIONARIO WHERE COUNT(*) > 1 GROUP BY SEXO;",
      "SELECT SEXO FROM FUNCIONARIO HAVING SEXO > 1 ORDER BY COUNT(*);",
      "SELECT SEXO, COUNT(*) FROM FUNCIONARIO GROUP BY SEXO HAVING COUNT(*) > 1;",
      "SELECT COUNT(SEXO) FROM FUNCIONARIO WHERE SEXO GROUP BY COUNT(*);"
    ],
    answer: 2,
    explanation: "A coluna SEXO deve formar os grupos, e a condição sobre COUNT(*) deve ser aplicada com HAVING."
  },
  {
    id: "bd-094",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Filtro e ordenação por mês",
    type: "simulado_prova",
    difficulty: "média",
    question: "Uma consulta deve listar alunas, ordenando primeiro pelo mês de nascimento e depois pelo nome. Avalie: I. O filtro é `WHERE SEXO='F'`. II. O mês é obtido com `EXTRACT(MONTH FROM DTNASCIMENTO)`. III. NOME deve ser o segundo critério do ORDER BY. Quais estão corretas?",
    options: [
      "Apenas I e II",
      "I, II e III",
      "Apenas I e III",
      "Apenas II e III"
    ],
    answer: 1,
    explanation: "O filtro, a extração do mês e a ordenação secundária por nome compõem a consulta apresentada no material."
  },
  {
    id: "bd-095",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Operadores de conjunto",
    type: "simulado_prova",
    difficulty: "fácil",
    question: "Associe: (1) une resultados removendo duplicatas; (2) une mantendo duplicatas; (3) retorna apenas registros comuns; (4) retorna registros da primeira consulta ausentes na segunda. Qual sequência de operadores corresponde a 1, 2, 3 e 4?",
    options: [
      "UNION, UNION ALL, INTERSECT e EXCEPT",
      "UNION ALL, UNION, EXCEPT e INTERSECT",
      "INTERSECT, EXCEPT, UNION e UNION ALL",
      "UNION, INTERSECT, UNION ALL e EXCEPT"
    ],
    answer: 0,
    explanation: "Essas são, respectivamente, as funções de UNION, UNION ALL, INTERSECT e EXCEPT."
  },
  {
    id: "bd-096",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "UNION e UNION ALL",
    type: "simulado_prova",
    difficulty: "fácil",
    question: "A primeira consulta retorna {A, B} e a segunda retorna {B, C}. Desconsiderando a ordem, quais resultados são esperados com UNION e UNION ALL, respectivamente?",
    options: [
      "{B} e {A, C}",
      "{A, B, B, C} e {A, B, C}",
      "{A, B, C} e {A, B, B, C}",
      "{A, C} e {B}"
    ],
    answer: 2,
    explanation: "UNION remove o B duplicado; UNION ALL mantém as duas ocorrências."
  },
  {
    id: "bd-097",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "INTERSECT e EXCEPT",
    type: "simulado_prova",
    difficulty: "média",
    question: "Se a primeira consulta retorna {1, 2, 3} e a segunda {2, 3, 4}, quais resultados correspondem a INTERSECT e a EXCEPT aplicada da primeira para a segunda?",
    options: [
      "{1, 4} e {2, 3}",
      "{1, 2, 3, 4} e {4}",
      "{1} e {2, 3}",
      "{2, 3} e {1}"
    ],
    answer: 3,
    explanation: "INTERSECT mantém 2 e 3, presentes nas duas consultas; EXCEPT mantém 1, exclusivo da primeira."
  },
  {
    id: "bd-098",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "JOIN versus operador de conjunto",
    type: "simulado_prova",
    difficulty: "fácil",
    question: "Em uma lista formada por UNION, FULL JOIN, INTERSECT e EXCEPT, qual item não é operador de conjunto?",
    options: [
      "UNION",
      "FULL JOIN",
      "INTERSECT",
      "EXCEPT"
    ],
    answer: 1,
    explanation: "FULL JOIN é um tipo de junção de tabelas; os outros três são operadores de conjunto."
  },
  {
    id: "bd-099",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Instalação do PostgreSQL",
    type: "simulado_prova",
    difficulty: "fácil",
    question: "Qual é a ordem apresentada para configurar, compilar e instalar o PostgreSQL em ambiente UNIX?",
    options: [
      "./configure, make, make install",
      "make install, ./configure, make",
      "make, make install, ./configure",
      "./configure, make install, make"
    ],
    answer: 0,
    explanation: "Primeiro configura-se a compilação, depois o código é compilado e, por fim, os arquivos são instalados."
  },
  {
    id: "bd-100",
    subject: "Banco de Dados",
    biome: "Mina Relacional",
    topic: "Etapas e dependências da instalação",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Analise: I. `./configure` verifica dependências e gera o Makefile. II. `make` compila o código-fonte. III. `make install` copia binários e arquivos para os diretórios de destino. IV. libpq é necessária apenas para compilar o servidor. Quais estão corretas?",
    options: [
      "Apenas I e IV",
      "Apenas II, III e IV",
      "Apenas I, II e III",
      "I, II, III e IV"
    ],
    answer: 2,
    explanation: "I, II e III descrevem as etapas corretamente; IV é falsa porque libpq também é usada por aplicações clientes."
  },
  {
    id: "ed-001",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Formatação numérica em C",
    type: "conceitual",
    difficulty: "fácil",
    question: "Ao escolher entre `%.1f`, `%f` e `%e` em `printf`, qual associação interpreta corretamente a finalidade de cada formato?",
    options: [
      "Uma casa decimal; formato decimal padrão; notação científica",
      "Notação científica; uma casa decimal; formato decimal padrão",
      "Formato decimal padrão; notação científica; uma casa decimal",
      "Uma casa decimal; notação científica; número inteiro"
    ],
    answer: 0,
    explanation: "O material associa `%.1f` a uma casa decimal, `%f` ao formato decimal padrão e `%e` à notação científica."
  },
  {
    id: "ed-002",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Variáveis globais",
    type: "conceitual",
    difficulty: "média",
    question: "Por que o material recomenda evitar o uso excessivo de variáveis globais, apesar de elas serem acessíveis durante toda a execução?",
    options: [
      "Porque deixam de existir ao terminar cada função",
      "Porque só podem armazenar números inteiros",
      "Porque podem aumentar o acoplamento entre partes do programa",
      "Porque impedem a criação de subprogramas"
    ],
    answer: 2,
    explanation: "O acesso amplo das variáveis globais pode elevar o acoplamento, razão pela qual seu uso excessivo deve ser evitado."
  },
  {
    id: "ed-003",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Variáveis locais",
    type: "conceitual",
    difficulty: "fácil",
    question: "Uma variável é declarada dentro de uma função. Qual combinação descreve corretamente seu escopo e seu tempo de existência segundo o PDF?",
    options: [
      "Escopo em todo o programa e existência durante toda a execução",
      "Escopo restrito à função e existência durante a execução dessa função",
      "Escopo restrito à função e existência permanente após o encerramento dela",
      "Escopo em todas as funções e existência apenas durante a compilação"
    ],
    answer: 1,
    explanation: "A variável local pertence ao escopo da função e existe apenas enquanto essa função está em execução."
  },
  {
    id: "ed-004",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Benefícios da modularização",
    type: "conceitual",
    difficulty: "fácil",
    question: "Qual efeito esperado justifica decompor um programa em funções ou módulos independentes?",
    options: [
      "Eliminar a necessidade de definir variáveis",
      "Transformar todos os dados em variáveis globais",
      "Garantir que todo algoritmo tenha complexidade constante",
      "Facilitar a manutenção e a reutilização do código"
    ],
    answer: 3,
    explanation: "A modularização favorece manutenção e reutilização ao dividir o programa em subprogramas independentes."
  },
  {
    id: "ed-005",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Struct em C",
    type: "conceitual",
    difficulty: "fácil",
    question: "Qual propriedade de uma `struct` permite representar um registro composto em C?",
    options: [
      "Executar automaticamente funções de ordenação",
      "Agrupar campos, inclusive de tipos diferentes, em uma única estrutura",
      "Armazenar somente caracteres em posições consecutivas",
      "Substituir qualquer variável local por uma variável global"
    ],
    answer: 1,
    explanation: "Uma struct é um tipo composto que reúne variáveis, inclusive heterogêneas, em uma mesma estrutura."
  },
  {
    id: "ed-006",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Princípio LIFO",
    type: "conceitual",
    difficulty: "fácil",
    question: "Em uma pilha, qual relação entre inserção e remoção expressa corretamente o princípio LIFO?",
    options: [
      "O primeiro elemento inserido deve ser removido primeiro",
      "Os elementos são removidos por ordem alfabética",
      "O último elemento inserido deve ser removido primeiro",
      "Qualquer elemento pode ser removido sem considerar posição"
    ],
    answer: 2,
    explanation: "LIFO significa Last In, First Out: o último elemento empilhado é o primeiro a sair."
  },
  {
    id: "ed-007",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Erro na operação push",
    type: "conceitual",
    difficulty: "fácil",
    question: "Em uma pilha implementada com array e `topo` iniciado em -1, em qual situação a operação `push(x)` encontra a condição de erro indicada no material?",
    options: [
      "Quando `topo == -1`, pois a pilha está vazia",
      "Quando `topo == MAX - 1`, pois a pilha está cheia",
      "Quando `topo == 0`, pois existe um único elemento",
      "Quando `topo < MAX - 1`, pois ainda existe espaço"
    ],
    answer: 1,
    explanation: "Push insere no topo e falha quando o topo já alcançou o último índice do array, `MAX - 1`."
  },
  {
    id: "ed-008",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Operações pop e peek",
    type: "conceitual",
    difficulty: "fácil",
    question: "Qual diferença essencial existe entre `pop()` e `peek()` em uma pilha não vazia?",
    options: [
      "Pop remove e retorna o topo; peek apenas consulta o topo",
      "Pop consulta a base; peek remove o topo",
      "Pop insere no topo; peek remove da base",
      "As duas operações removem o topo, mas peek também o reinsere"
    ],
    answer: 0,
    explanation: "Pop retira o elemento do topo, enquanto peek ou top retorna seu valor sem removê-lo."
  },
  {
    id: "ed-009",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Pilha vazia",
    type: "conceitual",
    difficulty: "média",
    question: "Se `topo` começa em -1, o que esse valor representa e quais operações de consulta ou remoção são afetadas?",
    options: [
      "Pilha cheia; push e peek encontram erro",
      "Pilha com um elemento; somente push encontra erro",
      "Pilha vazia; pop e peek encontram condição de erro",
      "Pilha circular; pop atualiza o índice com módulo"
    ],
    answer: 2,
    explanation: "Topo igual a -1 indica pilha vazia, condição de erro tanto para pop quanto para peek."
  },
  {
    id: "ed-010",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Conceito de fila circular",
    type: "conceitual",
    difficulty: "fácil",
    question: "Qual problema de uso do array uma fila circular procura resolver?",
    options: [
      "Ordenar automaticamente os elementos inseridos",
      "Reaproveitar posições por meio de índices que circulam no array",
      "Permitir remoções apenas no final da fila",
      "Converter o comportamento FIFO em LIFO"
    ],
    answer: 1,
    explanation: "A fila circular reaproveita o espaço do array fazendo seus índices retornarem ao início."
  },
  {
    id: "ed-011",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Índices de fila circular",
    type: "conceitual",
    difficulty: "média",
    question: "Na expressão `fim = (fim + 1) % MAX`, qual é a função conceitual do operador módulo?",
    options: [
      "Fazer o índice retornar a zero depois do último índice válido",
      "Impedir que qualquer elemento seja removido da fila",
      "Calcular quantos elementos estão ordenados",
      "Transformar o índice final no índice do topo de uma pilha"
    ],
    answer: 0,
    explanation: "O módulo mantém o índice dentro dos limites e produz o retorno ao início do array após a última posição."
  },
  {
    id: "ed-012",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Inversão com fila e pilha",
    type: "conceitual",
    difficulty: "difícil",
    question: "Por que transferir todos os elementos de uma fila para uma pilha e depois da pilha para outra fila inverte a ordem original?",
    options: [
      "Porque a segunda fila ordena os elementos antes de recebê-los",
      "Porque a primeira fila remove o último elemento antes dos demais",
      "Porque a pilha retira primeiro o último elemento que recebeu",
      "Porque o índice circular sempre percorre o array no sentido inverso"
    ],
    answer: 2,
    explanation: "A etapa da pilha aplica LIFO, devolvendo primeiro o último elemento transferido e produzindo a inversão."
  },
  {
    id: "ed-013",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Busca a partir da cabeça",
    type: "conceitual",
    difficulty: "fácil",
    question: "Uma coleção é percorrida por deslocamentos sucessivos a partir do primeiro elemento, chamado cabeça. A qual estrutura o material associa esse modo de busca?",
    options: [
      "Tabela hash",
      "Pilha com array",
      "Árvore binária de busca",
      "Lista encadeada"
    ],
    answer: 3,
    explanation: "O PDF associa a busca iniciada pela cabeça ao percurso de uma lista encadeada."
  },
  {
    id: "ed-014",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Lista simplesmente encadeada",
    type: "conceitual",
    difficulty: "fácil",
    question: "Por que uma lista simplesmente encadeada tende a usar menos memória por nó que uma lista duplamente encadeada?",
    options: [
      "Porque não armazena valores nos nós",
      "Porque mantém apenas o ponteiro para o próximo nó",
      "Porque substitui ponteiros por uma função hash",
      "Porque todos os nós compartilham um único endereço"
    ],
    answer: 1,
    explanation: "Cada nó da lista simples possui um ponteiro para o próximo, enquanto a lista dupla também guarda o anterior."
  },
  {
    id: "ed-015",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Percurso em lista duplamente encadeada",
    type: "conceitual",
    difficulty: "média",
    question: "Qual característica estrutural permite percorrer uma lista duplamente encadeada nas duas direções?",
    options: [
      "Cada nó mantém referências para o próximo e para o anterior",
      "Cada nó é armazenado simultaneamente em duas filas",
      "A lista reorganiza os nós com Bubble Sort",
      "A cabeça da lista funciona como uma tabela hash"
    ],
    answer: 0,
    explanation: "Os ponteiros para o próximo e para o anterior permitem avançar ou retroceder entre os nós."
  },
  {
    id: "ed-016",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Remoção em lista duplamente encadeada",
    type: "conceitual",
    difficulty: "fácil",
    question: "Segundo o material, qual vantagem de remoção uma lista duplamente encadeada oferece quando o nó a remover já é conhecido?",
    options: [
      "A remoção passa a exigir O(n log n) para reordenar a lista",
      "A remoção torna-se impossível se o nó estiver no meio",
      "A remoção pode ser feita em O(1)",
      "A remoção sempre exige percorrer a lista desde a cabeça"
    ],
    answer: 2,
    explanation: "Dado o nó, o material atribui à lista duplamente encadeada remoção em tempo O(1)."
  },
  {
    id: "ed-017",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Melhor caso do Bubble Sort",
    type: "conceitual",
    difficulty: "média",
    question: "Em qual condição o Bubble Sort pode apresentar tempo linear O(n), conforme o PDF?",
    options: [
      "Quando a lista já está ordenada",
      "Quando todos os valores são armazenados em uma árvore",
      "Quando a lista está necessariamente em ordem inversa",
      "Quando utiliza O(n) de memória adicional"
    ],
    answer: 0,
    explanation: "O material aponta O(n) como melhor caso do Bubble Sort quando a lista já está ordenada."
  },
  {
    id: "ed-018",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Tempo e espaço do Bubble Sort",
    type: "conceitual",
    difficulty: "difícil",
    question: "Qual combinação distingue corretamente o comportamento do Bubble Sort apresentado no material?",
    options: [
      "Tempo O(n log n) em todos os casos e espaço O(n)",
      "Tempo O(n²) no pior e no médio caso, com espaço O(1)",
      "Tempo O(n²) somente no melhor caso, com espaço O(log n)",
      "Tempo O(n) no pior caso e espaço O(n²)"
    ],
    answer: 1,
    explanation: "Bubble Sort tem pior e médio caso O(n²), mas trabalha in-place com espaço O(1)."
  },
  {
    id: "ed-019",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Selection Sort",
    type: "conceitual",
    difficulty: "difícil",
    question: "Qual descrição reúne a estratégia e as complexidades atribuídas ao Selection Sort no PDF?",
    options: [
      "Divide a lista, é estável e usa O(n) de espaço",
      "Usa heap binário, executa em O(n log n) e ocupa O(1)",
      "Encontra o mínimo e troca, executa em O(n²) e ocupa O(1)",
      "Compara vizinhos, tem melhor caso O(n) e ocupa O(log n)"
    ],
    answer: 2,
    explanation: "Selection Sort encontra o menor elemento para realizar a troca, tem tempo O(n²) e espaço O(1)."
  },
  {
    id: "ed-020",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Insertion Sort",
    type: "conceitual",
    difficulty: "difícil",
    question: "Qual perfil explica por que o Insertion Sort é indicado no material para listas quase ordenadas?",
    options: [
      "Melhor caso O(n), pior caso O(n²) e espaço O(1)",
      "Tempo O(n log n) em todos os casos e espaço O(n)",
      "Tempo O(n²) em todos os casos e espaço O(log n)",
      "Melhor caso O(1), pior caso O(n) e espaço O(n²)"
    ],
    answer: 0,
    explanation: "Insertion Sort pode chegar a O(n) no melhor caso, embora tenha pior caso O(n²), e usa espaço O(1)."
  },
  {
    id: "ed-021",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Merge Sort",
    type: "conceitual",
    difficulty: "difícil",
    question: "Qual trade-off do Merge Sort é destacado pelo material?",
    options: [
      "É in-place, mas seu tempo sempre cresce como O(n²)",
      "Usa O(1) de espaço, mas perde a estabilidade",
      "Tem melhor caso O(n), mas exige um heap binário",
      "Mantém tempo O(n log n) e estabilidade, mas requer O(n) de espaço extra"
    ],
    answer: 3,
    explanation: "Merge Sort é estável e executa em O(n log n), porém precisa de O(n) de memória adicional."
  },
  {
    id: "ed-022",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Quick Sort",
    type: "conceitual",
    difficulty: "difícil",
    question: "Qual conjunto de características corresponde ao Quick Sort na tabela do PDF?",
    options: [
      "O(n²) sempre, espaço O(1) e seleção do menor elemento",
      "O(n log n) médio, O(n²) pior, espaço O(log n) e rapidez prática",
      "O(n log n) sempre, espaço O(n) e estabilidade",
      "O(n) médio, O(n log n) pior e espaço O(n²)"
    ],
    answer: 1,
    explanation: "O material apresenta Quick Sort com média O(n log n), pior caso O(n²), espaço O(log n) e bom desempenho prático."
  },
  {
    id: "ed-023",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Heap Sort",
    type: "conceitual",
    difficulty: "difícil",
    question: "Qual alternativa caracteriza corretamente o Heap Sort segundo o resumo?",
    options: [
      "Usa um heap binário, executa em O(n log n) e ocupa O(1) de espaço adicional",
      "Usa listas encadeadas, executa em O(n²) e ocupa O(n)",
      "Divide e conquista, é estável e ocupa O(n)",
      "Compara apenas elementos vizinhos e tem melhor caso O(n)"
    ],
    answer: 0,
    explanation: "Heap Sort utiliza heap binário, mantém tempo O(n log n) e é in-place, com espaço O(1)."
  },
  {
    id: "ed-024",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Colisão em tabela hash",
    type: "conceitual",
    difficulty: "fácil",
    question: "O que caracteriza uma colisão em uma tabela hash, antes de se escolher uma estratégia para tratá-la?",
    options: [
      "Uma chave ser convertida em dois valores diferentes ao mesmo tempo",
      "Duas chaves produzirem o mesmo índice",
      "Uma busca começar pelo primeiro nó da lista",
      "O índice ultrapassar MAX e retornar ao início do array"
    ],
    answer: 1,
    explanation: "Há colisão quando a função hash mapeia duas chaves para o mesmo índice da tabela."
  },
  {
    id: "ed-025",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Propriedade da BST",
    type: "conceitual",
    difficulty: "fácil",
    question: "Qual regra deve valer em cada nó de uma Árvore Binária de Busca (BST)?",
    options: [
      "Valores menores ficam à esquerda e valores maiores à direita",
      "Valores maiores ficam à esquerda e valores menores à direita",
      "Todos os valores ficam apenas nos nós da esquerda",
      "Os valores são posicionados pelo índice de uma função hash"
    ],
    answer: 0,
    explanation: "Na BST, cada comparação direciona valores menores à esquerda e maiores à direita do nó atual."
  },
  {
    id: "ed-026",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Aplicação de printf",
    type: "aplicação",
    difficulty: "fácil",
    question: "Um relatório recebeu o valor `9.14159265`, mas apresentou `Valor total: 9.1`. Qual decisão de formatação explica essa redução na saída?",
    options: [
      "Usar `%f`, que sempre limita a saída a uma casa decimal",
      "Usar `%e`, que elimina a parte fracionária",
      "Usar `%.1f`, que solicita uma casa decimal",
      "Usar uma struct com três campos float"
    ],
    answer: 2,
    explanation: "O formato `%.1f` solicita uma única casa decimal, explicando a apresentação do valor como 9.1."
  },
  {
    id: "ed-027",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Escolha de formato numérico",
    type: "aplicação",
    difficulty: "fácil",
    question: "Um programa precisa apresentar `9.14159265` em notação científica. Qual especificador do resumo deve ser usado no `printf`?",
    options: [
      "%.1f",
      "%f",
      "%e",
      "%d"
    ],
    answer: 2,
    explanation: "O especificador `%e` é o formato indicado no material para exibir números em notação científica."
  },
  {
    id: "ed-028",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Uso de variável global",
    type: "aplicação",
    difficulty: "fácil",
    question: "Um contador precisa ser consultado por várias funções e permanecer disponível durante toda a execução. Seguindo as definições do PDF, onde ele deve ser declarado para ter esse alcance?",
    options: [
      "Dentro de uma única função, como variável local",
      "Fora de qualquer função, como variável global",
      "Dentro de uma struct, obrigatoriamente como texto",
      "No topo de uma pilha, antes de cada chamada"
    ],
    answer: 1,
    explanation: "Uma variável declarada fora das funções é global e fica acessível em todo o programa durante a execução."
  },
  {
    id: "ed-029",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Escopo de variável local",
    type: "aplicação",
    difficulty: "média",
    question: "A função `calcular` declara internamente a variável `resultado`. Depois que a função termina, outra função tenta acessar diretamente essa variável. O que explica o problema?",
    options: [
      "Resultado é local, tem escopo restrito e existe apenas durante a execução de `calcular`",
      "Resultado é global, mas só pode ser usado por uma pilha",
      "Toda variável declarada em função torna-se um campo de struct",
      "Variáveis locais permanecem acessíveis durante toda a execução do programa"
    ],
    answer: 0,
    explanation: "Variáveis locais pertencem ao escopo da função e existem somente enquanto essa função é executada."
  },
  {
    id: "ed-030",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Aplicação da modularização",
    type: "aplicação",
    difficulty: "fácil",
    question: "Um programa extenso mistura leitura, cálculo e exibição em um único bloco. Qual reorganização aplica a modularização apresentada no PDF?",
    options: [
      "Repetir o bloco inteiro sempre que uma tarefa for necessária",
      "Converter todas as instruções em variáveis globais",
      "Separar as tarefas em funções ou módulos independentes",
      "Guardar cada instrução em um nó de uma BST"
    ],
    answer: 2,
    explanation: "Modularizar é decompor o programa em subprogramas independentes, facilitando manutenção e reutilização."
  },
  {
    id: "ed-031",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Representação de posição 3D",
    type: "aplicação",
    difficulty: "fácil",
    question: "Um personagem precisa armazenar as coordenadas tridimensionais `x`, `y` e `z`. Qual representação segue o exemplo do material?",
    options: [
      "Uma estrutura contendo três campos do tipo float",
      "Um único ponteiro para inteiro sem campos adicionais",
      "Uma fila circular contendo apenas caracteres",
      "Uma variável global para cada possível posição"
    ],
    answer: 0,
    explanation: "O exemplo do PDF representa uma posição 3D por uma struct com três valores float: x, y e z."
  },
  {
    id: "ed-032",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Capacidade de pilha com array",
    type: "aplicação",
    difficulty: "difícil",
    question: "Uma pilha usa array com `MAX = 5` e está com `topo = 3`. Após um `push(42)` bem-sucedido, qual será o estado e o efeito de tentar outro push?",
    options: [
      "Topo será 3 e o próximo push ainda terá duas posições livres",
      "Topo será 4, a pilha estará cheia e o próximo push encontrará erro",
      "Topo será 5 e a pilha só ficará cheia quando chegar a 6",
      "Topo será -1 e o próximo push removerá o valor 42"
    ],
    answer: 1,
    explanation: "Com índices de 0 a 4, o push leva o topo a `MAX - 1`; nesse ponto a pilha está cheia."
  },
  {
    id: "ed-033",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Consulta de pilha vazia",
    type: "aplicação",
    difficulty: "fácil",
    question: "Uma pilha inicia com `topo = -1` e nenhuma inserção é realizada. O que ocorre ao chamar `peek()`?",
    options: [
      "Peek retorna o índice MAX - 1",
      "Peek insere automaticamente um valor no topo",
      "Peek retorna zero e altera o topo para 0",
      "Peek encontra uma condição de erro porque a pilha está vazia"
    ],
    answer: 3,
    explanation: "Topo igual a -1 representa pilha vazia, e peek não pode consultar um elemento inexistente."
  },
  {
    id: "ed-034",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Aplicação de pop e peek",
    type: "aplicação",
    difficulty: "fácil",
    question: "Uma pilha contém 10 na base e 20 no topo. Executam-se `peek()`, `pop()` e outro `peek()`. Quais valores são obtidos, nessa ordem?",
    options: [
      "20, 20 e 10",
      "20, 10 e 10",
      "10, 20 e 10",
      "20, 20 e 20"
    ],
    answer: 0,
    explanation: "O primeiro peek consulta 20 sem removê-lo; pop remove 20; o segundo peek então consulta 10."
  },
  {
    id: "ed-035",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Pilha em desfazer/refazer",
    type: "aplicação",
    difficulty: "média",
    question: "Um editor registrou, nessa ordem, os comandos “digitar”, “aplicar negrito” e “apagar”. Se o histórico usa uma pilha, qual comando será desfeito primeiro?",
    options: [
      "Digitar, por ter sido o primeiro",
      "Aplicar negrito, por estar no meio",
      "Apagar, por ter sido o último",
      "Todos ao mesmo tempo, pela regra FIFO"
    ],
    answer: 2,
    explanation: "O histórico segue LIFO: o último comando executado, apagar, é o primeiro a ser desfeito."
  },
  {
    id: "ed-036",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Atendimento com fila FIFO",
    type: "aplicação",
    difficulty: "fácil",
    question: "Ana, Bruno e Carla entram nessa ordem em uma fila inicialmente vazia. Sem novas entradas, quem será removido primeiro?",
    options: [
      "Ana",
      "Bruno",
      "Carla",
      "A pessoa escolhida pelo último índice do array"
    ],
    answer: 0,
    explanation: "Em uma fila FIFO, o primeiro elemento inserido é também o primeiro removido."
  },
  {
    id: "ed-037",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Atualização de fila circular",
    type: "aplicação",
    difficulty: "média",
    question: "O array de uma fila circular possui oito posições, e `fim` aponta para a última delas, de índice 7. Ao avançar circularmente para reaproveitar o array, em qual índice continuará a inserção?",
    options: [
      "8",
      "7",
      "1",
      "0"
    ],
    answer: 3,
    explanation: "O cálculo `(7 + 1) % 8` resulta em 0, fazendo o índice circular retornar ao início."
  },
  {
    id: "ed-038",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Inversão de uma fila",
    type: "aplicação",
    difficulty: "média",
    question: "É necessário construir uma nova fila com a ordem inversa da fila original usando o procedimento do PDF. Qual estrutura deve receber temporariamente os elementos?",
    options: [
      "Outra fila FIFO, sem nenhuma estrutura intermediária",
      "Uma pilha LIFO",
      "Uma tabela hash com sondagem linear",
      "Uma variável local para cada elemento"
    ],
    answer: 1,
    explanation: "A transferência pela pilha aplica LIFO; ao reinserir os elementos na nova fila, a ordem fica invertida."
  },
  {
    id: "ed-039",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Escolha de lista simplesmente encadeada",
    type: "aplicação",
    difficulty: "média",
    question: "Uma coleção será percorrida somente do primeiro ao último nó, e o objetivo é reduzir a memória usada pelos ponteiros. Qual estrutura do resumo é mais adequada?",
    options: [
      "Lista simplesmente encadeada, com ponteiro apenas para o próximo nó",
      "Lista duplamente encadeada, com dois ponteiros por nó",
      "Merge Sort, com espaço adicional O(n)",
      "Tabela hash, porque elimina todos os ponteiros"
    ],
    answer: 0,
    explanation: "A lista simples usa um único ponteiro por nó e consome menos memória que a lista dupla."
  },
  {
    id: "ed-040",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Escolha de lista duplamente encadeada",
    type: "aplicação",
    difficulty: "média",
    question: "Uma aplicação precisa avançar e retroceder entre registros encadeados. Qual estrutura oferece diretamente os vínculos necessários?",
    options: [
      "Pilha com array, usando somente o topo",
      "Fila circular, usando somente o índice fim",
      "Lista simplesmente encadeada, sem referência anterior",
      "Lista duplamente encadeada, com próximo e anterior"
    ],
    answer: 3,
    explanation: "Os dois ponteiros de cada nó da lista dupla permitem percorrer a coleção nas duas direções."
  },
  {
    id: "ed-041",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Remoção com nó conhecido",
    type: "aplicação",
    difficulty: "difícil",
    question: "Um algoritmo já possui a referência exata do nó que será removido e deseja aproveitar a remoção O(1) citada no PDF. Qual estrutura deve utilizar?",
    options: [
      "Lista duplamente encadeada",
      "Fila FIFO",
      "Array ordenado com Bubble Sort",
      "Tabela hash sem estratégia de colisão"
    ],
    answer: 0,
    explanation: "O material associa à lista duplamente encadeada a remoção O(1) quando o nó é conhecido."
  },
  {
    id: "ed-042",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Aplicação de chaining",
    type: "aplicação",
    difficulty: "fácil",
    question: "Duas chaves distintas geraram o mesmo índice em uma tabela hash. O requisito é manter ambas em uma estrutura encadeada associada a esse índice. Qual estratégia deve ser aplicada?",
    options: [
      "Chaining",
      "Open addressing com sondagem linear",
      "Fila circular",
      "Inserção em BST"
    ],
    answer: 0,
    explanation: "Chaining mantém as chaves que colidem em uma lista encadeada vinculada ao mesmo índice."
  },
  {
    id: "ed-043",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Ordenação com espaço constante",
    type: "aplicação",
    difficulty: "difícil",
    question: "Uma implementação não pode reservar um vetor auxiliar proporcional ao tamanho da entrada. Qual grupo contém apenas algoritmos classificados no PDF com espaço O(1)?",
    options: [
      "Bubble Sort, Insertion Sort e Selection Sort",
      "Merge Sort, Quick Sort e Bubble Sort",
      "Merge Sort, Insertion Sort e Quick Sort",
      "Quick Sort, Merge Sort e Selection Sort"
    ],
    answer: 0,
    explanation: "Bubble, Insertion e Selection são in-place e usam O(1); Merge usa O(n) e Quick usa O(log n)."
  },
  {
    id: "ed-044",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Identificação do Selection Sort",
    type: "aplicação",
    difficulty: "média",
    question: "Um algoritmo percorre a parte ainda não ordenada, encontra o menor elemento e o troca de posição. Qual algoritmo da tabela está sendo aplicado?",
    options: [
      "Merge Sort",
      "Selection Sort",
      "Quick Sort",
      "Heap Sort"
    ],
    answer: 1,
    explanation: "Encontrar o mínimo e realizar a troca é a característica indicada para o Selection Sort."
  },
  {
    id: "ed-045",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Ordenação de lista quase ordenada",
    type: "aplicação",
    difficulty: "média",
    question: "Uma lista já está quase ordenada, e deseja-se aproveitar o algoritmo destacado como eficiente nesse cenário. Qual deve ser escolhido?",
    options: [
      "Insertion Sort",
      "Selection Sort",
      "Merge Sort",
      "Heap Sort"
    ],
    answer: 0,
    explanation: "O resumo destaca o Insertion Sort como eficiente para listas quase ordenadas e com melhor caso O(n)."
  },
  {
    id: "ed-046",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Escolha do Merge Sort",
    type: "aplicação",
    difficulty: "difícil",
    question: "Uma ordenação precisa ser estável e manter tempo O(n log n); há memória O(n) disponível para espaço extra. Qual algoritmo atende ao perfil do PDF?",
    options: [
      "Bubble Sort",
      "Selection Sort",
      "Merge Sort",
      "Insertion Sort"
    ],
    answer: 2,
    explanation: "Merge Sort é estável, executa em O(n log n) e utiliza O(n) de espaço adicional."
  },
  {
    id: "ed-047",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Escolha do Quick Sort",
    type: "aplicação",
    difficulty: "difícil",
    question: "Busca-se o algoritmo descrito como mais rápido na prática, com média O(n log n), aceitando pior caso O(n²) e espaço O(log n). Qual é ele?",
    options: [
      "Heap Sort",
      "Merge Sort",
      "Selection Sort",
      "Quick Sort"
    ],
    answer: 3,
    explanation: "Essas complexidades e a rapidez prática são as características atribuídas ao Quick Sort."
  },
  {
    id: "ed-048",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Escolha do Heap Sort",
    type: "aplicação",
    difficulty: "difícil",
    question: "Uma solução deve usar heap binário, garantir O(n log n) e manter espaço adicional O(1). Qual algoritmo da tabela satisfaz os três requisitos?",
    options: [
      "Heap Sort",
      "Merge Sort",
      "Quick Sort",
      "Bubble Sort"
    ],
    answer: 0,
    explanation: "Heap Sort usa heap binário, tem tempo O(n log n) e é in-place, com espaço O(1)."
  },
  {
    id: "ed-049",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Cálculo de índice hash",
    type: "aplicação",
    difficulty: "média",
    question: "A função hash soma os códigos de “Ana” e aplica módulo 10: `(65 + 110 + 97) % 10`. Em qual índice a chave será armazenada?",
    options: [
      "0",
      "2",
      "7",
      "10"
    ],
    answer: 1,
    explanation: "A soma é 272, e `272 % 10` resulta no índice 2."
  },
  {
    id: "ed-050",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Inserção em BST",
    type: "aplicação",
    difficulty: "fácil",
    question: "Em uma BST de palavras, “Limão” já está em um nó. Ao inserir “Goiaba”, para qual lado a comparação alfabética direciona o novo valor?",
    options: [
      "Para a esquerda de Limão, porque Goiaba é menor alfabeticamente",
      "Para a direita de Limão, porque Goiaba é menor alfabeticamente",
      "Para o mesmo nó, porque toda palavra ocupa a raiz",
      "Para o índice 2, calculado por módulo 10"
    ],
    answer: 0,
    explanation: "Como Goiaba vem antes de Limão na ordem alfabética, ela é inserida à esquerda do nó Limão."
  },
  {
    id: "ed-051",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Pegadinha - formatos de printf",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "fácil",
    question: "Um aluno afirmou que `%f` e `%.1f` sempre mostram a mesma quantidade de casas decimais. Qual correção está de acordo com o PDF?",
    options: [
      "`%f` mostra seis casas no exemplo, enquanto `%.1f` mostra uma",
      "`%f` usa notação científica e `%.1f` mostra seis casas",
      "Os dois formatos eliminam toda a parte decimal",
      "`%.1f` só pode ser usado com números inteiros"
    ],
    answer: 0,
    explanation: "No material, `%f` apresenta seis casas decimais e `%.1f` limita a saída a uma casa."
  },
  {
    id: "ed-052",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Erro comum - escopo de variáveis",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Qual afirmação inverte incorretamente as definições de variável global e local?",
    options: [
      "A global é declarada fora das funções e pode aumentar o acoplamento",
      "A local tem escopo restrito à função em que foi declarada",
      "A global permanece acessível durante a execução do programa",
      "A local é declarada fora das funções e fica acessível em todos os escopos"
    ],
    answer: 3,
    explanation: "A descrição da última alternativa pertence à variável global, não à variável local."
  },
  {
    id: "ed-053",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Erro comum - modularização",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Um estudante disse que modularizar significa concentrar todo o código em uma única função e tornar as variáveis globais. Onde está o erro?",
    options: [
      "Modularização exige trocar funções por filas circulares",
      "Modularização divide o programa em subprogramas independentes",
      "Modularização impede manutenção e reutilização",
      "Modularização serve apenas para formatar números com printf"
    ],
    answer: 1,
    explanation: "O conceito consiste em decompor o programa em funções ou módulos independentes, favorecendo manutenção e reúso."
  },
  {
    id: "ed-054",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Comparação - struct e representações inadequadas",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Para representar uma posição 3D, por que um ponteiro para inteiro ou um array de caracteres não corresponde à solução indicada no resumo?",
    options: [
      "Porque uma posição 3D precisa obrigatoriamente ser uma variável global",
      "Porque somente uma fila pode armazenar três coordenadas",
      "Porque o exemplo pede uma estrutura com três campos float: x, y e z",
      "Porque structs aceitam apenas caracteres e ponteiros"
    ],
    answer: 2,
    explanation: "O PDF indica uma struct contendo três valores float para representar as coordenadas x, y e z."
  },
  {
    id: "ed-055",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Comparação - LIFO e FIFO",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "fácil",
    question: "Qual comparação entre pilha e fila está correta, sem trocar LIFO por FIFO?",
    options: [
      "Pilha remove o primeiro inserido; fila remove o último",
      "Pilha e fila sempre removem o último inserido",
      "Pilha segue LIFO; fila segue FIFO",
      "Pilha segue FIFO; fila segue LIFO"
    ],
    answer: 2,
    explanation: "A pilha remove primeiro o último inserido, enquanto a fila remove primeiro o primeiro inserido."
  },
  {
    id: "ed-056",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Comparação - erros em operações de pilha",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Uma revisão de código encontrou duas proteções: impedir inserção quando `topo == MAX - 1` e impedir remoção ou consulta quando `topo == -1`. Como essas verificações devem ser avaliadas?",
    options: [
      "As duas estão invertidas",
      "As duas estão corretas para push, pop e peek",
      "Somente a proteção da inserção está correta",
      "Somente a proteção da consulta está correta"
    ],
    answer: 1,
    explanation: "Não se pode inserir em pilha cheia nem remover ou consultar o topo de uma pilha vazia."
  },
  {
    id: "ed-057",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Pegadinha - estados do topo",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Com `topo` iniciado em -1, um aluno trocou as condições de pilha vazia e cheia. Qual par corrige o erro?",
    options: [
      "Vazia em `topo == MAX - 1`; cheia em `topo == -1`",
      "Vazia em `topo == 0`; cheia em `topo == MAX`",
      "Vazia em `topo == -1`; cheia em `topo == MAX - 1`",
      "Vazia em `topo == 1`; cheia em `topo == MAX + 1`"
    ],
    answer: 2,
    explanation: "-1 representa ausência de elementos; MAX - 1 é o último índice disponível do array."
  },
  {
    id: "ed-058",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Erro comum - peek remove o topo",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "fácil",
    question: "A frase “peek e pop sempre removem o elemento do topo” contém qual erro?",
    options: [
      "Pop insere um elemento em vez de removê-lo",
      "Peek consulta o topo sem removê-lo",
      "Peek consulta a base da pilha e a remove",
      "Pop só funciona quando a pilha está cheia"
    ],
    answer: 1,
    explanation: "Pop remove o topo; peek ou top apenas consulta seu valor."
  },
  {
    id: "ed-059",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Erro comum - fila para desfazer",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Por que usar uma fila FIFO para desfazer ações produziria um comportamento diferente do esperado no material?",
    options: [
      "Porque a fila desfaria primeiro a ação mais antiga, não a última",
      "Porque uma fila nunca permite inserir ações",
      "Porque FIFO e LIFO produzem sempre a mesma ordem",
      "Porque desfazer exige ordenar as ações com Merge Sort"
    ],
    answer: 0,
    explanation: "Desfazer precisa recuperar primeiro a ação mais recente, comportamento LIFO de uma pilha."
  },
  {
    id: "ed-060",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Erro comum - avanço da fila circular",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Uma implementação atualiza `fim` apenas com `fim + 1`, sem aplicar `% MAX`. Qual comportamento circular deixa de ser garantido?",
    options: [
      "A remoção do último elemento inserido",
      "A ordenação automática da fila",
      "O retorno do índice ao início após a última posição",
      "A criação de dois ponteiros em cada nó"
    ],
    answer: 2,
    explanation: "O módulo por MAX faz o índice voltar a zero e permite reaproveitar o início do array."
  },
  {
    id: "ed-061",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Pegadinha - ordem após fila e pilha",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Um aluno afirmou que transferir `Fila → Pilha → Fila` preserva a ordem original porque as duas extremidades se compensam. Qual avaliação está correta?",
    options: [
      "A afirmação é correta, pois fila e pilha seguem FIFO",
      "A afirmação é falsa: a etapa LIFO faz a fila final ficar em ordem inversa",
      "A afirmação é correta somente quando MAX é par",
      "A afirmação é falsa porque a fila final fica sempre vazia"
    ],
    answer: 1,
    explanation: "A pilha devolve primeiro o último elemento recebido, invertendo a sequência colocada na nova fila."
  },
  {
    id: "ed-062",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Comparação - ponteiros das listas",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "fácil",
    question: "Qual alternativa não troca a quantidade de ponteiros das listas simples e dupla?",
    options: [
      "A lista simples usa dois; a dupla usa um",
      "As duas usam obrigatoriamente três ponteiros",
      "A lista simples usa um; a dupla usa próximo e anterior",
      "A lista simples não usa ponteiro; a dupla usa apenas o anterior"
    ],
    answer: 2,
    explanation: "Cada nó simples aponta para o próximo; cada nó duplo aponta para o próximo e para o anterior."
  },
  {
    id: "ed-063",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Erro comum - inserção em lista dupla",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "A afirmação “listas duplamente encadeadas não permitem inserir um nó no meio” deve ser julgada como:",
    options: [
      "Verdadeira, pois a lista só possui uma extremidade",
      "Verdadeira, pois dois ponteiros impedem novas ligações",
      "Falsa, pois a inserção pode ocorrer em qualquer posição",
      "Falsa, mas somente porque a lista usa uma função hash"
    ],
    answer: 2,
    explanation: "O PDF marca essa afirmação como falsa: listas duplas permitem inserção no meio e em outras posições."
  },
  {
    id: "ed-064",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Comparação - custo e vantagem das listas",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Um projeto quer simultaneamente usar apenas um ponteiro por nó e percorrer a coleção para frente e para trás. Por que a lista simples não entrega as duas condições?",
    options: [
      "Porque a lista simples não armazena valores nos nós",
      "Porque seu único ponteiro referencia o próximo nó, sem oferecer o vínculo anterior",
      "Porque ela exige O(n) de espaço adicional para cada ponteiro",
      "Porque somente tabelas hash podem percorrer uma coleção"
    ],
    answer: 1,
    explanation: "A lista simples economiza memória com o ponteiro próximo, mas o percurso reverso é uma vantagem da lista dupla."
  },
  {
    id: "ed-065",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Pegadinha - complexidade do Bubble Sort",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Qual correção deve ser feita à frase “Bubble Sort tem complexidade O(n log n) e nunca pode executar em tempo linear”?",
    options: [
      "Seu pior e médio caso são O(n²), e o melhor pode ser O(n) se a lista já estiver ordenada",
      "Seu tempo é O(1) em todos os casos porque ele é in-place",
      "Seu tempo é sempre O(n log n), mas seu espaço é O(n²)",
      "Seu pior caso é O(n), e o melhor é O(n²)"
    ],
    answer: 0,
    explanation: "O PDF destaca O(n²) no pior e médio caso e O(n) no melhor caso já ordenado."
  },
  {
    id: "ed-066",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Pegadinha - espaço dos algoritmos internos",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Por que a afirmação “todos os algoritmos de ordenação interna exigem O(n²) de espaço” está errada?",
    options: [
      "Porque todos usam obrigatoriamente O(n log n) de espaço",
      "Porque Bubble, Insertion e Selection usam O(1), enquanto Merge usa O(n)",
      "Porque somente o Bubble Sort é uma ordenação interna",
      "Porque complexidade de espaço não se aplica a ordenação"
    ],
    answer: 1,
    explanation: "O próprio material contrapõe algoritmos in-place de espaço O(1) ao Merge Sort, que usa O(n)."
  },
  {
    id: "ed-067",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Erro comum - Merge Sort in-place",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Um resumo de aluno classificou o Merge Sort como in-place, com espaço O(1). Qual dado do PDF contradiz essa classificação?",
    options: [
      "Merge Sort tem pior caso O(n²)",
      "Merge Sort usa heap binário",
      "Merge Sort precisa de O(n) de espaço extra",
      "Merge Sort só funciona em listas já ordenadas"
    ],
    answer: 2,
    explanation: "O Merge Sort requer memória adicional O(n), por isso não pertence ao grupo de espaço O(1)."
  },
  {
    id: "ed-068",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Erro comum - melhor caso do Selection Sort",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Um aluno concluiu que o Selection Sort passa a O(n) quando a entrada já está ordenada. Segundo a tabela, qual é o erro?",
    options: [
      "Selection Sort é O(n²) em todos os casos",
      "Selection Sort é O(n log n) em todos os casos",
      "Selection Sort usa O(n) de espaço e não possui tempo definido",
      "Selection Sort tem O(1) de tempo por encontrar o mínimo"
    ],
    answer: 0,
    explanation: "A tabela atribui O(n²) sempre ao Selection Sort, ainda que seu espaço seja O(1)."
  },
  {
    id: "ed-069",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Comparação - Bubble e Insertion Sort",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Qual comparação entre Bubble Sort e Insertion Sort evita confundir seus melhores casos e suas características?",
    options: [
      "Ambos têm melhor caso O(n); o Insertion é destacado para listas quase ordenadas",
      "Bubble tem melhor caso O(n log n), e Insertion tem O(n²) em todos os casos",
      "Ambos usam O(n) de espaço porque não são in-place",
      "Insertion usa heap binário, enquanto Bubble divide e conquista"
    ],
    answer: 0,
    explanation: "Os dois podem atingir O(n) no melhor caso, e o PDF destaca o Insertion para entradas quase ordenadas."
  },
  {
    id: "ed-070",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Comparação - Quick Sort e Heap Sort",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Qual alternativa corrige a troca indevida das garantias de tempo entre Quick Sort e Heap Sort?",
    options: [
      "Quick é O(n log n) sempre; Heap pode chegar a O(n²)",
      "Quick pode chegar a O(n²); Heap permanece O(n log n)",
      "Os dois são O(n²) sempre",
      "Os dois têm melhor e pior caso O(n)"
    ],
    answer: 1,
    explanation: "O Quick Sort tem pior caso O(n²), enquanto o Heap Sort mantém O(n log n)."
  },
  {
    id: "ed-071",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Comparação - Merge Sort e Quick Sort",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Duas fichas foram separadas dos nomes dos algoritmos. A ficha A diz “estável, divide e conquista, espaço O(n)”; a ficha B diz “mais rápido na prática, espaço O(log n)”. Quais nomes completam A e B?",
    options: [
      "A: Quick Sort; B: Merge Sort",
      "A: Merge Sort; B: Quick Sort",
      "A: Heap Sort; B: Selection Sort",
      "A: Bubble Sort; B: Insertion Sort"
    ],
    answer: 1,
    explanation: "Merge Sort é estável e usa O(n); Quick Sort é destacado pela rapidez prática e usa O(log n)."
  },
  {
    id: "ed-072",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Pegadinha - algoritmos de espaço O(1)",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Um aluno colocou Bubble, Selection, Insertion e Merge no mesmo grupo de algoritmos com espaço O(1). Qual elemento torna o grupo incorreto?",
    options: [
      "Bubble Sort",
      "Selection Sort",
      "Insertion Sort",
      "Merge Sort"
    ],
    answer: 3,
    explanation: "Merge Sort usa O(n) de espaço extra; os outros três são classificados como in-place com O(1)."
  },
  {
    id: "ed-073",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Comparação - chaining e open addressing",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Qual alternativa não troca as duas estratégias de tratamento de colisão apresentadas no PDF?",
    options: [
      "Chaining procura a próxima posição livre; open addressing cria uma lista no mesmo índice",
      "Chaining e open addressing sempre descartam a nova chave",
      "Chaining mantém os elementos em lista no mesmo índice; open addressing procura outra posição livre",
      "Chaining move a chave para uma BST; open addressing volta ao topo de uma pilha"
    ],
    answer: 2,
    explanation: "Encadeamento agrupa colisões em uma lista; endereçamento aberto busca uma posição disponível."
  },
  {
    id: "ed-074",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Erro comum - significado de colisão",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Qual interpretação de colisão em tabela hash deve ser rejeitada?",
    options: [
      "Duas chaves distintas podem gerar o mesmo índice",
      "Uma estratégia de tratamento é necessária quando índices coincidem",
      "Colisão significa obrigatoriamente que as duas chaves são idênticas",
      "Chaining pode manter valores com o mesmo hash em uma lista"
    ],
    answer: 2,
    explanation: "Colisão é a coincidência do índice gerado; ela não exige que as chaves sejam iguais."
  },
  {
    id: "ed-075",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Pegadinha - lados da BST",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "fácil",
    question: "Um aluno colocou “Goiaba” à direita de “Limão” por considerar que valores menores ficam desse lado. Qual é a correção?",
    options: [
      "Goiaba deve ficar à esquerda, pois é menor alfabeticamente que Limão",
      "Goiaba deve permanecer à direita, mas por ser maior que Limão",
      "Goiaba deve substituir Limão na raiz",
      "Goiaba deve ser armazenada no índice 2 de uma tabela hash"
    ],
    answer: 0,
    explanation: "Na BST, valores menores ficam à esquerda; alfabeticamente, Goiaba é menor que Limão."
  },
  {
    id: "ed-076",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Variáveis globais e locais",
    type: "simulado_prova",
    difficulty: "fácil",
    question: "Analise: I. Uma variável global é declarada fora das funções. II. Uma variável local tem escopo restrito à função. III. O uso excessivo de globais pode aumentar o acoplamento. Quais afirmações estão corretas?",
    options: [
      "Apenas I e II",
      "Apenas I e III",
      "Apenas II e III",
      "I, II e III"
    ],
    answer: 3,
    explanation: "As três afirmações correspondem às definições e à recomendação apresentadas no PDF."
  },
  {
    id: "ed-077",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Modularização e struct",
    type: "simulado_prova",
    difficulty: "média",
    question: "Um programa de personagens precisa facilitar manutenção e guardar posições tridimensionais. Qual solução combina corretamente os dois conceitos do material?",
    options: [
      "Concentrar tudo em uma função e guardar x, y e z em um ponteiro para inteiro",
      "Separar tarefas em funções e representar cada posição por uma struct com três floats",
      "Transformar todas as tarefas em globais e guardar a posição em caracteres",
      "Usar somente uma fila para substituir funções e coordenadas"
    ],
    answer: 1,
    explanation: "A modularização separa responsabilidades, e a struct com três floats representa as coordenadas x, y e z."
  },
  {
    id: "ed-078",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Formatos numéricos em C",
    type: "simulado_prova",
    difficulty: "fácil",
    question: "Considere: I. `%.1f` apresenta uma casa decimal. II. `%f` apresenta seis casas no exemplo. III. `%e` usa notação científica. Quais estão corretas?",
    options: [
      "Apenas I",
      "Apenas I e II",
      "Apenas II e III",
      "I, II e III"
    ],
    answer: 3,
    explanation: "Os três formatos estão associados exatamente a essas formas de apresentação no resumo."
  },
  {
    id: "ed-079",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Rastreamento de pilha",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Uma pilha vazia executa `push(10)`, `push(20)`, `pop()`, `push(30)` e `peek()`. Qual alternativa informa, nessa ordem, o valor removido por pop, o valor consultado por peek e o topo final?",
    options: [
      "10, 20 e 0",
      "20, 30 e 1",
      "20, 10 e 0",
      "30, 20 e 2"
    ],
    answer: 1,
    explanation: "Pop remove 20; push coloca 30 sobre 10; peek consulta 30 sem remover, deixando topo igual a 1."
  },
  {
    id: "ed-080",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Operações e erros em pilha",
    type: "simulado_prova",
    difficulty: "média",
    question: "Avalie: I. Push encontra erro se a pilha estiver cheia. II. Pop encontra erro se a pilha estiver vazia. III. Peek consulta e remove o elemento do topo. Quais afirmações estão corretas?",
    options: [
      "Apenas I e II",
      "Apenas I e III",
      "Apenas II e III",
      "I, II e III"
    ],
    answer: 0,
    explanation: "I e II estão corretas; peek consulta o topo sem removê-lo."
  },
  {
    id: "ed-081",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Histórico de desfazer",
    type: "simulado_prova",
    difficulty: "fácil",
    question: "Um editor registrou as ações A, B e C, nessa ordem, em uma pilha. Se o usuário executar desfazer duas vezes, quais ações serão retiradas do histórico?",
    options: [
      "A e B",
      "A e C",
      "C e B",
      "B e A"
    ],
    answer: 2,
    explanation: "A regra LIFO retira primeiro C, a ação mais recente, e depois B."
  },
  {
    id: "ed-082",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Comparação prática entre fila e pilha",
    type: "simulado_prova",
    difficulty: "média",
    question: "Os valores 5, 10 e 15 são inseridos nessa ordem em uma fila e em uma pilha inicialmente vazias. Qual par representa a primeira remoção da fila e da pilha, respectivamente?",
    options: [
      "5 e 15",
      "15 e 5",
      "5 e 5",
      "15 e 15"
    ],
    answer: 0,
    explanation: "A fila remove 5 por FIFO; a pilha remove 15 por LIFO."
  },
  {
    id: "ed-083",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Cálculo em fila circular",
    type: "simulado_prova",
    difficulty: "média",
    question: "Em uma fila circular com `MAX = 6`, `fim` começa em 4. Após duas atualizações por `fim = (fim + 1) % MAX`, qual será o valor de `fim`?",
    options: [
      "0",
      "4",
      "5",
      "6"
    ],
    answer: 0,
    explanation: "A primeira atualização leva fim a 5; a segunda calcula 6 % 6 e retorna 0."
  },
  {
    id: "ed-084",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Transferência entre fila e pilha",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Uma fila contém 1, 2 e 3 nessa ordem. Considere: I. A retirada da fila fornece 1, 2 e 3. II. Depois de empilhados, a pilha fornece 3, 2 e 1. III. A nova fila recebe os elementos na ordem 3, 2 e 1. Quais estão corretas?",
    options: [
      "Apenas I e II",
      "Apenas I e III",
      "Apenas II e III",
      "I, II e III"
    ],
    answer: 3,
    explanation: "FIFO preserva a retirada inicial, e a etapa LIFO inverte a sequência antes da reinserção."
  },
  {
    id: "ed-085",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Listas simples e duplas",
    type: "simulado_prova",
    difficulty: "média",
    question: "Analise: I. Um nó de lista simples possui ponteiro para o próximo. II. Um nó de lista dupla possui próximo e anterior. III. A lista dupla permite inserção no meio. IV. A lista dupla pode ser percorrida nas duas direções. Quais estão corretas?",
    options: [
      "Apenas I e II",
      "Apenas I, II e IV",
      "Apenas II, III e IV",
      "I, II, III e IV"
    ],
    answer: 3,
    explanation: "As quatro afirmações reproduzem as características das listas apresentadas no material."
  },
  {
    id: "ed-086",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Escolha entre tipos de lista",
    type: "simulado_prova",
    difficulty: "fácil",
    question: "O módulo A precisa economizar memória e só avança entre nós; o módulo B precisa avançar e retroceder. Quais listas atendem melhor a A e B, respectivamente?",
    options: [
      "Duplamente encadeada e simplesmente encadeada",
      "Simplesmente encadeada e duplamente encadeada",
      "Duas listas simplesmente encadeadas",
      "Duas filas circulares"
    ],
    answer: 1,
    explanation: "A lista simples usa menos ponteiros; a dupla oferece os vínculos próximo e anterior."
  },
  {
    id: "ed-087",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Análise do Bubble Sort",
    type: "simulado_prova",
    difficulty: "média",
    question: "Sobre Bubble Sort: I. Pior e médio caso são O(n²). II. O melhor caso pode ser O(n) em lista já ordenada. III. Seu espaço é O(1). Quais estão corretas?",
    options: [
      "Apenas I",
      "Apenas I e II",
      "Apenas II e III",
      "I, II e III"
    ],
    answer: 3,
    explanation: "As três características constam na tabela e nas observações do PDF."
  },
  {
    id: "ed-088",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Identificação de algoritmos de ordenação",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Associe: (1) encontra o mínimo e troca; (2) é eficiente para listas quase ordenadas; (3) é estável e divide e conquista. Qual sequência identifica 1, 2 e 3?",
    options: [
      "Bubble Sort, Heap Sort e Quick Sort",
      "Selection Sort, Insertion Sort e Merge Sort",
      "Insertion Sort, Selection Sort e Heap Sort",
      "Quick Sort, Bubble Sort e Merge Sort"
    ],
    answer: 1,
    explanation: "As descrições correspondem, respectivamente, a Selection, Insertion e Merge Sort."
  },
  {
    id: "ed-089",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Quick Sort e Heap Sort",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Considere: I. Quick Sort tem média O(n log n) e pior caso O(n²). II. Seu espaço é O(log n). III. Heap Sort usa heap binário, mantém O(n log n) e espaço O(1). Quais estão corretas?",
    options: [
      "Apenas I e II",
      "Apenas I e III",
      "Apenas II e III",
      "I, II e III"
    ],
    answer: 3,
    explanation: "As três afirmações correspondem aos perfis de Quick Sort e Heap Sort na tabela."
  },
  {
    id: "ed-090",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Requisitos de ordenação",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Uma equipe exige estabilidade e tempo O(n log n) em todos os casos. Qual escolha e consequência de memória estão de acordo com o material?",
    options: [
      "Merge Sort, aceitando espaço extra O(n)",
      "Quick Sort, garantindo espaço O(1)",
      "Selection Sort, aceitando espaço O(n)",
      "Bubble Sort, garantindo tempo O(n log n)"
    ],
    answer: 0,
    explanation: "Merge Sort é estável e O(n log n), mas requer O(n) de memória adicional."
  },
  {
    id: "ed-091",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Ordenação interna e espaço",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Analise: I. Bubble, Insertion e Selection usam espaço O(1). II. Merge Sort usa O(n) e ainda é ordenação interna. III. Logo, é falso que toda ordenação interna exija O(n²) de espaço. Quais estão corretas?",
    options: [
      "Apenas I",
      "Apenas I e II",
      "Apenas II e III",
      "I, II e III"
    ],
    answer: 3,
    explanation: "As três afirmações formam exatamente a correção da pegadinha destacada no resumo."
  },
  {
    id: "ed-092",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Tabela de complexidades",
    type: "simulado_prova",
    difficulty: "média",
    question: "Qual linha contém uma associação incorreta entre algoritmo, tempo e espaço?",
    options: [
      "Bubble Sort — pior caso O(n²), espaço O(1)",
      "Selection Sort — tempo O(n²), espaço O(1)",
      "Insertion Sort — melhor O(n), pior O(n²), espaço O(1)",
      "Merge Sort — tempo O(n log n), espaço O(1)"
    ],
    answer: 3,
    explanation: "O tempo do Merge Sort está correto, mas seu espaço é O(n), não O(1)."
  },
  {
    id: "ed-093",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Comparação ampla de ordenação",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Considere: I. Merge e Heap mantêm O(n log n), mas usam espaços O(n) e O(1), respectivamente. II. Bubble e Selection usam O(1) e apresentam O(n²) nos casos indicados na tabela. III. Quick tem média O(n log n), mas pode chegar a O(n²). Quais estão corretas?",
    options: [
      "Apenas I",
      "Apenas I e II",
      "Apenas II e III",
      "I, II e III"
    ],
    answer: 3,
    explanation: "As três comparações preservam as complexidades de tempo e espaço fornecidas no PDF."
  },
  {
    id: "ed-094",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Tratamento de colisão hash",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Carlos já ocupa o índice 3, e Amanda gera o mesmo índice. Segundo os exemplos, onde Amanda fica com chaining e com sondagem linear, respectivamente?",
    options: [
      "Na lista do índice 3; na próxima posição livre, índice 4",
      "No índice 4; na lista do índice 3",
      "Nas duas estratégias, Amanda substitui Carlos",
      "Nas duas estratégias, Amanda é descartada"
    ],
    answer: 0,
    explanation: "Chaining mantém a colisão em uma lista no índice 3; sondagem linear busca a posição livre seguinte."
  },
  {
    id: "ed-095",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Função hash e colisão",
    type: "simulado_prova",
    difficulty: "média",
    question: "Analise: I. A função hash mapeia uma chave para um índice. II. Há colisão quando duas chaves geram o mesmo índice. III. Open addressing mantém obrigatoriamente uma lista encadeada no índice original. Quais estão corretas?",
    options: [
      "Apenas I e II",
      "Apenas I e III",
      "Apenas II e III",
      "I, II e III"
    ],
    answer: 0,
    explanation: "I e II estão corretas; a lista no mesmo índice pertence ao chaining, não ao open addressing."
  },
  {
    id: "ed-096",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Inserção em árvore binária de busca",
    type: "simulado_prova",
    difficulty: "fácil",
    question: "Uma BST tem `M` na raiz. Em seguida, são inseridos `C`, `T` e `A`, nessa ordem. Em qual posição `A` será inserido?",
    options: [
      "À esquerda de C",
      "À direita de C",
      "À esquerda de T",
      "À direita de T"
    ],
    answer: 0,
    explanation: "A é menor que M e segue à esquerda; depois é menor que C e ocupa a esquerda desse nó."
  },
  {
    id: "ed-097",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Tempo e espaço em ordenação",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Qual par reúne dois algoritmos de espaço O(1), mas contrapõe um pior caso O(n²) a outro com tempo O(n log n) em todos os casos?",
    options: [
      "Bubble Sort e Heap Sort",
      "Merge Sort e Quick Sort",
      "Insertion Sort e Selection Sort",
      "Merge Sort e Bubble Sort"
    ],
    answer: 0,
    explanation: "Bubble usa O(1) e tem pior caso O(n²); Heap usa O(1) e mantém O(n log n)."
  },
  {
    id: "ed-098",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Associação de estruturas a problemas",
    type: "simulado_prova",
    difficulty: "média",
    question: "Associe: (1) desfazer ações; (2) atender pela ordem de chegada; (3) percorrer a partir da cabeça; (4) agrupar x, y e z. Qual sequência de estruturas atende aos quatro casos?",
    options: [
      "Fila, pilha, BST e variável global",
      "Pilha, fila, lista e struct",
      "Lista, struct, fila e pilha",
      "BST, lista, pilha e fila"
    ],
    answer: 1,
    explanation: "Desfazer usa pilha; atendimento usa fila; busca pela cabeça usa lista; coordenadas são agrupadas em struct."
  },
  {
    id: "ed-099",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Condições estruturais",
    type: "simulado_prova",
    difficulty: "média",
    question: "Considere: I. `topo == -1` indica pilha vazia. II. `(fim + 1) % MAX` produz o avanço circular. III. Um nó de lista dupla possui próximo e anterior. Quais estão corretas?",
    options: [
      "Apenas I",
      "Apenas I e II",
      "Apenas II e III",
      "I, II e III"
    ],
    answer: 3,
    explanation: "As três condições correspondem às implementações de pilha, fila circular e lista dupla do material."
  },
  {
    id: "ed-100",
    subject: "Estrutura de Dados",
    biome: "Mina das Estruturas",
    topic: "Revisão integrada",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Avalie: I. `%e` exibe notação científica. II. Uma variável local existe durante a execução da função. III. Merge Sort utiliza espaço O(n). IV. Colisão hash ocorre quando duas chaves geram o mesmo índice. Quais estão corretas?",
    options: [
      "Apenas I e II",
      "Apenas I, II e III",
      "Apenas II, III e IV",
      "I, II, III e IV"
    ],
    answer: 3,
    explanation: "As quatro afirmações estão de acordo com as definições e complexidades do PDF."
  },
  {
    id: "as-001",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Modelo Cascata",
    type: "conceitual",
    difficulty: "fácil",
    question: "Qual característica estrutural define o modelo Cascata apresentado no PDF?",
    options: [
      "Fases sequenciais e rígidas, de requisitos até manutenção",
      "Entregas independentes sem levantamento de requisitos",
      "Ciclos orientados exclusivamente por riscos",
      "Ausência de uma etapa de testes"
    ],
    answer: 0,
    explanation: "O Cascata organiza requisitos, design, implementação, teste e manutenção em fases sequenciais."
  },
  {
    id: "as-002",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Cascata com retroalimentação",
    type: "conceitual",
    difficulty: "fácil",
    question: "O que diferencia o Cascata com retroalimentação do Cascata rígido?",
    options: [
      "A eliminação da definição de requisitos",
      "A possibilidade de revisitar fases anteriores para pequenas revisões",
      "A entrega obrigatória de partes funcionais em toda fase",
      "A análise de riscos como única atividade do projeto"
    ],
    answer: 1,
    explanation: "A retroalimentação permite retornar a fases anteriores quando pequenas revisões são necessárias."
  },
  {
    id: "as-003",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Modelo Espiral",
    type: "conceitual",
    difficulty: "média",
    question: "Por que o modelo Espiral é associado a projetos grandes, complexos e com riscos?",
    options: [
      "Porque impede qualquer revisão após o início",
      "Porque elimina ciclos e concentra tudo em uma entrega",
      "Porque combina iterações com análise de riscos em cada ciclo",
      "Porque dispensa controle de escopo, tempo e custos"
    ],
    answer: 2,
    explanation: "A análise de riscos repetida a cada ciclo é a característica central do modelo Espiral."
  },
  {
    id: "as-004",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Modelo Incremental",
    type: "conceitual",
    difficulty: "fácil",
    question: "No modelo Incremental, como o produto chega ao cliente?",
    options: [
      "Somente após todas as funções serem concluídas em uma fase única",
      "Em partes funcionais progressivas",
      "Sem nenhuma funcionalidade até a manutenção",
      "Por ciclos que apenas documentam riscos"
    ],
    answer: 1,
    explanation: "O Incremental entrega partes funcionais progressivamente, permitindo entregas parciais."
  },
  {
    id: "as-005",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Modelo Iterativo e Incremental",
    type: "conceitual",
    difficulty: "média",
    question: "Qual combinação caracteriza o modelo Iterativo e Incremental?",
    options: [
      "Fases rígidas sem retorno e uma entrega final",
      "Iterações repetidas com incremento de funcionalidades",
      "Somente análise de riscos, sem implementação",
      "Requisitos descartados antes de cada ciclo"
    ],
    answer: 1,
    explanation: "Esse modelo repete iterações enquanto adiciona funcionalidades, sendo comum em métodos ágeis."
  },
  {
    id: "as-006",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Etapas do Cascata",
    type: "conceitual",
    difficulty: "fácil",
    question: "Qual é o primeiro estágio do desenvolvimento de um novo sistema no modelo Cascata, segundo o material?",
    options: [
      "Manutenção",
      "Teste",
      "Definição de requisitos",
      "Implantação de incrementos"
    ],
    answer: 2,
    explanation: "A sequência do Cascata começa pela definição dos requisitos do sistema."
  },
  {
    id: "as-007",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Relacionamento include",
    type: "conceitual",
    difficulty: "fácil",
    question: "O que o relacionamento `include` expressa entre casos de uso?",
    options: [
      "Um comportamento obrigatório e essencial ao caso base",
      "Um comportamento opcional que pode não ocorrer",
      "Uma restrição de desempenho do sistema inteiro",
      "Uma herança exclusiva entre componentes MVC"
    ],
    answer: 0,
    explanation: "Include representa uma inclusão obrigatória, sempre executada pelo caso de uso base."
  },
  {
    id: "as-008",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Relacionamento extend",
    type: "conceitual",
    difficulty: "fácil",
    question: "Qual possibilidade é própria do relacionamento `extend`?",
    options: [
      "A extensão deve ocorrer em toda execução",
      "A extensão pode não ocorrer",
      "O caso base deixa de existir",
      "O caso filho herda obrigatoriamente todos os atores"
    ],
    answer: 1,
    explanation: "Extend adiciona um comportamento opcional, que pode ou não ser executado."
  },
  {
    id: "as-009",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Generalização em casos de uso",
    type: "conceitual",
    difficulty: "fácil",
    question: "Qual ideia está presente na generalização de casos de uso ou atores?",
    options: [
      "O filho herda características do pai",
      "A extensão torna-se sempre obrigatória",
      "Os dados são movidos para um repositório central",
      "A View passa a controlar o Model"
    ],
    answer: 0,
    explanation: "Generalização representa herança: o caso ou ator filho herda do elemento pai."
  },
  {
    id: "as-010",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Requisitos funcionais",
    type: "conceitual",
    difficulty: "fácil",
    question: "O que há em comum entre os exemplos “registrar a entrada do veículo” e “gerar relatório diário” no material?",
    options: [
      "Ambos expressam serviços ou ações que o sistema deve fornecer",
      "Somente o tempo máximo de resposta",
      "A porcentagem de disponibilidade do sistema",
      "O número de interfaces permitido por componente"
    ],
    answer: 0,
    explanation: "Requisitos funcionais declaram o que o sistema faz, incluindo serviços e reações a entradas."
  },
  {
    id: "as-011",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Requisitos não funcionais",
    type: "conceitual",
    difficulty: "fácil",
    question: "Qual escopo caracteriza os requisitos não funcionais descritos no resumo?",
    options: [
      "Apenas os dados internos de um componente isolado",
      "Restrições de timing, desempenho e padrões aplicadas ao sistema como um todo",
      "Somente as entradas e saídas de cada caso de uso",
      "A herança entre atores e casos de uso"
    ],
    answer: 1,
    explanation: "Não funcionais impõem restrições aos serviços, como desempenho e disponibilidade, abrangendo o sistema."
  },
  {
    id: "as-012",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Controller no MVC",
    type: "conceitual",
    difficulty: "média",
    question: "Por que o Controller é considerado intermediário no MVC?",
    options: [
      "Porque armazena sozinho todos os dados e regras",
      "Porque interpreta entradas, envia requisições ao Model e prepara dados para a View",
      "Porque sua única função é desenhar a interface",
      "Porque substitui Model e View em sistemas interativos"
    ],
    answer: 1,
    explanation: "O Controller coordena as ações do usuário, a lógica do Model e a resposta apresentada pela View."
  },
  {
    id: "as-013",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Model no MVC",
    type: "conceitual",
    difficulty: "fácil",
    question: "Qual responsabilidade distingue o Model dos outros componentes MVC?",
    options: [
      "Exibir os dados diretamente ao usuário",
      "Interpretar exclusivamente eventos visuais",
      "Encapsular acesso aos dados e funções que executam tarefas",
      "Definir as perguntas do modelo CANVAS"
    ],
    answer: 2,
    explanation: "O Model concentra dados, lógica e procedimentos básicos usados para executar as tarefas."
  },
  {
    id: "as-014",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "View no MVC",
    type: "conceitual",
    difficulty: "fácil",
    question: "Que papel a View exerce na interação usuário-aplicação?",
    options: [
      "Exibe os dados fornecidos e estabelece a interface com o usuário",
      "Executa a análise de riscos de cada ciclo",
      "Mantém os dados centralizados de todos os subsistemas",
      "Define as regras de herança dos casos de uso"
    ],
    answer: 0,
    explanation: "A View apresenta os dados e constitui a interface por meio da qual o usuário interage."
  },
  {
    id: "as-015",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Definição de componente de software",
    type: "conceitual",
    difficulty: "difícil",
    question: "Qual definição abrange corretamente as formas que um componente de software pode assumir no material?",
    options: [
      "Somente um objeto com exatamente três interfaces",
      "Uma unidade independente e autossuficiente, que pode ser objeto, conjunto de objetos, sistema ou implementação",
      "Apenas uma camada que consome serviços superiores",
      "Exclusivamente uma tela pertencente à View"
    ],
    answer: 1,
    explanation: "O conceito é amplo e inclui diferentes implementações, desde que sejam independentes e autossuficientes."
  },
  {
    id: "as-016",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Encapsulamento de componentes",
    type: "conceitual",
    difficulty: "fácil",
    question: "No princípio de encapsulamento, de que conhecimento o usuário do componente depende?",
    options: [
      "Da implementação interna completa",
      "Da forma exata como os dados são armazenados",
      "Da especificação ou interface oferecida",
      "Do código-fonte de todos os componentes relacionados"
    ],
    answer: 2,
    explanation: "O encapsulamento oculta o funcionamento interno e permite depender apenas da especificação."
  },
  {
    id: "as-017",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Reusabilidade de componentes",
    type: "conceitual",
    difficulty: "fácil",
    question: "Quando um componente demonstra reusabilidade?",
    options: [
      "Quando só funciona no sistema para o qual foi criado",
      "Quando pode ser empregado em diferentes sistemas",
      "Quando revela toda a implementação ao usuário",
      "Quando depende da implementação de todos os demais"
    ],
    answer: 1,
    explanation: "Reusabilidade é a possibilidade de utilizar o mesmo componente em sistemas distintos."
  },
  {
    id: "as-018",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Independência de componentes",
    type: "conceitual",
    difficulty: "difícil",
    question: "O que o princípio de independência afirma sobre um componente?",
    options: [
      "Ele funciona sem depender da implementação dos outros",
      "Ele precisa compartilhar todos os seus dados internamente",
      "Ele só pode existir dentro de uma arquitetura de repositório",
      "Ele deve possuir no máximo três interfaces"
    ],
    answer: 0,
    explanation: "Independência significa não depender da implementação interna de outros componentes."
  },
  {
    id: "as-019",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Desenvolvimento Baseado em Componentes",
    type: "conceitual",
    difficulty: "difícil",
    question: "Qual visão fundamenta o Desenvolvimento Baseado em Componentes (DBC)?",
    options: [
      "Construir arquiteturas complexas a partir de unidades bem especificadas e testadas",
      "Evitar a decomposição das funcionalidades em componentes",
      "Restringir componentes a telas de interface",
      "Substituir componentes por fases rígidas do Cascata"
    ],
    answer: 0,
    explanation: "O DBC compõe arquiteturas complexas utilizando unidades bem definidas, testadas e autossuficientes."
  },
  {
    id: "as-020",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Interfaces de componentes",
    type: "conceitual",
    difficulty: "fácil",
    question: "O princípio de alta coesão estabelece um limite máximo de três interfaces por componente?",
    options: [
      "Sim, para qualquer componente autossuficiente",
      "Sim, mas somente na arquitetura em camadas",
      "Não; o material afirma que esse limite não existe",
      "Não; componentes são proibidos de possuir interfaces"
    ],
    answer: 2,
    explanation: "O PDF identifica como falsa a regra de no máximo três interfaces por componente."
  },
  {
    id: "as-021",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Arquitetura em camadas",
    type: "conceitual",
    difficulty: "difícil",
    question: "Como as camadas se relacionam na arquitetura em camadas descrita no material?",
    options: [
      "Cada camada oferece serviços à superior e consome serviços da inferior",
      "Todas as camadas acessam somente um repositório sem oferecer serviços",
      "A camada superior fornece serviços à inferior e não consome nenhum",
      "As camadas não possuem separação nem independência"
    ],
    answer: 0,
    explanation: "A separação das camadas preserva a relação de oferecer serviços acima e consumir serviços abaixo."
  },
  {
    id: "as-022",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Arquitetura de repositório",
    type: "conceitual",
    difficulty: "fácil",
    question: "Qual papel dos dados caracteriza a arquitetura de repositório ou blackboard?",
    options: [
      "Os dados permanecem centralizados em um único lugar",
      "Os dados são obrigatoriamente separados por fases do Cascata",
      "Cada View mantém uma cópia independente sem compartilhamento",
      "Os dados são substituídos por relacionamentos include"
    ],
    answer: 0,
    explanation: "O estilo de repositório é fortemente baseado em dados centralizados."
  },
  {
    id: "as-023",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Aplicação do MVC",
    type: "conceitual",
    difficulty: "média",
    question: "A que tipo de sistema o material associa a aplicação do estilo MVC?",
    options: [
      "Sistemas sem interação e sem interface",
      "Sistemas interativos",
      "Somente repositórios de dados centralizados",
      "Exclusivamente projetos em Cascata rígido"
    ],
    answer: 1,
    explanation: "O resumo indica o MVC como estilo aplicável a sistemas interativos."
  },
  {
    id: "as-024",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Modelo CANVAS",
    type: "conceitual",
    difficulty: "fácil",
    question: "Quais grupos de perguntas fundamentais organizam os nove blocos do CANVAS no PDF?",
    options: [
      "Quem, o quê, quando, como e onde",
      "Model, View, Controller, include e extend",
      "Requisitos, design, teste, risco e manutenção",
      "Dados, interface, herança, coesão e fábrica"
    ],
    answer: 0,
    explanation: "O CANVAS agrupa os nove blocos pelas perguntas Quem?, O quê?, Quando?, Como? e Onde?."
  },
  {
    id: "as-025",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Refinamento de artefatos",
    type: "conceitual",
    difficulty: "difícil",
    question: "Que resultado o refinamento progressivo deve produzir para o desenvolvedor?",
    options: [
      "Especificações detalhadas o suficiente para não exigir inferências",
      "Artefatos vagos para permitir interpretações livres",
      "Somente documentos de negócio, sem artefatos de sistema",
      "A eliminação de todas as especificações antes da implementação"
    ],
    answer: 0,
    explanation: "Refinar artefatos de negócio e de sistema evita que o desenvolvedor precise inferir elementos."
  },
  {
    id: "as-026",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Sequência do modelo Cascata",
    type: "aplicação",
    difficulty: "fácil",
    question: "Uma equipe segue rigorosamente a sequência do Cascata e acabou de concluir a definição dos requisitos. Qual fase vem imediatamente depois no fluxo apresentado?",
    options: [
      "Design",
      "Manutenção",
      "Teste",
      "Análise de riscos"
    ],
    answer: 0,
    explanation: "A sequência indicada é Requisitos, Design, Implementação, Teste e Manutenção."
  },
  {
    id: "as-027",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Aplicação do Cascata com retroalimentação",
    type: "aplicação",
    difficulty: "fácil",
    question: "Durante o design, surgiu uma pequena correção que exige retornar à fase de requisitos. Qual variação do modelo permite explicitamente essa revisão?",
    options: [
      "Cascata com retroalimentação",
      "Cascata rígido sem retorno",
      "Arquitetura de repositório",
      "Modelo CANVAS"
    ],
    answer: 0,
    explanation: "O Cascata com retroalimentação permite revisitar fases anteriores quando pequenas revisões são necessárias."
  },
  {
    id: "as-028",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Aplicação do modelo Espiral",
    type: "aplicação",
    difficulty: "fácil",
    question: "Um sistema grande e complexo precisa reavaliar riscos a cada novo ciclo de desenvolvimento. Qual modelo atende diretamente a essa necessidade?",
    options: [
      "Incremental sem iterações",
      "Cascata rígido",
      "Espiral",
      "Arquitetura em camadas"
    ],
    answer: 2,
    explanation: "O Espiral combina desenvolvimento iterativo com análise de riscos em cada ciclo."
  },
  {
    id: "as-029",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Entrega incremental",
    type: "aplicação",
    difficulty: "média",
    question: "Uma entrega parcial contém apenas documentos, sem nenhuma função utilizável. Por que ela ainda não representa o incremento descrito no material?",
    options: [
      "Porque um incremento deve ser uma parte funcional entregue progressivamente",
      "Porque toda entrega incremental precisa encerrar a manutenção",
      "Porque incrementos são apenas análises de risco",
      "Porque o modelo Incremental proíbe entregas ao cliente"
    ],
    answer: 0,
    explanation: "No modelo Incremental, as entregas parciais acrescentam partes funcionais do produto."
  },
  {
    id: "as-030",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Aplicação iterativa e incremental",
    type: "aplicação",
    difficulty: "média",
    question: "Uma equipe trabalha em ciclos repetidos e, em cada ciclo, acrescenta funcionalidades ao sistema. Qual abordagem está sendo aplicada?",
    options: [
      "Cascata sem retroalimentação",
      "Iterativa e Incremental",
      "Somente arquitetura de repositório",
      "Generalização de casos de uso"
    ],
    answer: 1,
    explanation: "A combinação de iterações repetidas com incrementos de funcionalidade define a abordagem Iterativa e Incremental."
  },
  {
    id: "as-031",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Seleção de modelos de desenvolvimento",
    type: "aplicação",
    difficulty: "difícil",
    question: "O projeto A é simples e tem requisitos estáveis; o projeto B é grande e exige análise de riscos em cada ciclo. Quais modelos são mais adequados para A e B, respectivamente?",
    options: [
      "Espiral e Cascata",
      "Cascata e Espiral",
      "Incremental e Cascata com retroalimentação",
      "CANVAS e MVC"
    ],
    answer: 1,
    explanation: "Cascata atende requisitos bem definidos; Espiral é indicado para projetos complexos e orientados a riscos."
  },
  {
    id: "as-032",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Aplicação de include",
    type: "aplicação",
    difficulty: "fácil",
    question: "Em um estacionamento, “Gerar ticket impresso” é executado obrigatoriamente ao “Registrar Entrada”. Qual relacionamento deve ligar os casos de uso?",
    options: [
      "extend",
      "generalização",
      "include",
      "refinamento"
    ],
    answer: 2,
    explanation: "Como gerar o ticket é essencial e sempre ocorre, o relacionamento correto é include."
  },
  {
    id: "as-033",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Aplicação de extend",
    type: "aplicação",
    difficulty: "fácil",
    question: "No mesmo sistema, “Gerar Fatura” pode não ocorrer durante “Registrar Saída”. Qual relacionamento representa essa possibilidade?",
    options: [
      "include",
      "extend",
      "generalização",
      "encapsulamento"
    ],
    answer: 1,
    explanation: "Extend representa um comportamento opcional, que pode não ser executado pelo caso base."
  },
  {
    id: "as-034",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Aplicação de generalização",
    type: "aplicação",
    difficulty: "média",
    question: "Um ator especializado deve herdar o comportamento definido para um ator mais geral. Qual relação UML expressa essa herança?",
    options: [
      "Generalização",
      "Include",
      "Extend",
      "Incremento"
    ],
    answer: 0,
    explanation: "Na generalização, o elemento filho herda características do elemento pai."
  },
  {
    id: "as-035",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Identificação de requisito funcional",
    type: "aplicação",
    difficulty: "fácil",
    question: "A especificação determina: “O sistema deve gerar diariamente a lista de processos cadastrados naquele dia”. Como esse requisito deve ser classificado?",
    options: [
      "Funcional, pois define uma ação do sistema",
      "Não funcional, pois estabelece disponibilidade",
      "Não funcional, pois limita o tempo de resposta",
      "Arquitetural, pois define uma camada"
    ],
    answer: 0,
    explanation: "Gerar a lista é um serviço que o sistema deve executar, portanto é um requisito funcional."
  },
  {
    id: "as-036",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Identificação de requisito não funcional",
    type: "aplicação",
    difficulty: "média",
    question: "A frase “o sistema deve responder em até 2 segundos” define qual tipo de requisito?",
    options: [
      "Funcional, porque descreve uma nova tela",
      "Não funcional, porque impõe uma restrição de desempenho",
      "Funcional, porque cria um relatório",
      "Generalização, porque estabelece herança"
    ],
    answer: 1,
    explanation: "O limite de tempo restringe o desempenho do sistema e, por isso, é não funcional."
  },
  {
    id: "as-037",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Classificação conjunta de requisitos",
    type: "aplicação",
    difficulty: "difícil",
    question: "Classifique: I. “Registrar a entrada do veículo”. II. “Estar disponível 99% do tempo”. Qual alternativa está correta?",
    options: [
      "I e II são funcionais",
      "I é funcional e II é não funcional",
      "I é não funcional e II é funcional",
      "I e II são não funcionais"
    ],
    answer: 1,
    explanation: "Registrar entrada é uma ação; disponibilidade é uma restrição aplicada ao sistema."
  },
  {
    id: "as-038",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Controller em ação",
    type: "aplicação",
    difficulty: "média",
    question: "O usuário aciona um comando, e um componente interpreta o evento antes de enviar uma requisição à lógica. Qual componente MVC executa essa etapa?",
    options: [
      "View",
      "Model",
      "Controller",
      "Repositório"
    ],
    answer: 2,
    explanation: "O Controller interpreta eventos de entrada e encaminha solicitações ao Model."
  },
  {
    id: "as-039",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Model em ação",
    type: "aplicação",
    difficulty: "média",
    question: "Uma tarefa precisa acessar dados encapsulados e executar uma função básica da aplicação. Em qual componente MVC essa responsabilidade deve ficar?",
    options: [
      "Model",
      "View",
      "Controller",
      "CANVAS"
    ],
    answer: 0,
    explanation: "O Model encapsula o acesso aos dados e fornece procedimentos que executam tarefas."
  },
  {
    id: "as-040",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "View em ação",
    type: "aplicação",
    difficulty: "fácil",
    question: "Após o processamento, os dados precisam ser exibidos na interface do usuário. Qual componente MVC assume essa função?",
    options: [
      "Controller",
      "Model",
      "View",
      "Componente de risco"
    ],
    answer: 2,
    explanation: "A View apresenta os dados e estabelece a interface de interação com o usuário."
  },
  {
    id: "as-041",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Fluxo completo no MVC",
    type: "aplicação",
    difficulty: "difícil",
    question: "Uma entrada do usuário deve ser interpretada, processada pela lógica e finalmente exibida. Qual sequência de componentes representa esse fluxo?",
    options: [
      "Model → View → Controller",
      "View → Model → Controller",
      "Controller → Model → View",
      "Controller → View → Model"
    ],
    answer: 2,
    explanation: "O Controller recebe a ação, solicita o processamento ao Model e encaminha a resposta à View."
  },
  {
    id: "as-042",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Encapsulamento aplicado",
    type: "aplicação",
    difficulty: "média",
    question: "Ao usar um botão de pagamento, o cliente conhece a interface, mas não precisa saber como o processamento ocorre internamente. Qual princípio está sendo aplicado?",
    options: [
      "Encapsulamento",
      "Generalização",
      "Retroalimentação",
      "Centralização de dados"
    ],
    answer: 0,
    explanation: "O encapsulamento esconde a implementação e expõe ao usuário apenas a especificação do componente."
  },
  {
    id: "as-043",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Reusabilidade e independência",
    type: "aplicação",
    difficulty: "difícil",
    question: "O componente A é usado em vários sistemas; o componente B funciona sem depender da implementação dos demais. Quais princípios aparecem em A e B, respectivamente?",
    options: [
      "Independência e encapsulamento",
      "Reusabilidade e independência",
      "Encapsulamento e reusabilidade",
      "Generalização e include"
    ],
    answer: 1,
    explanation: "Uso em diferentes sistemas indica reusabilidade; ausência de dependência de implementação indica independência."
  },
  {
    id: "as-044",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Aplicação do DBC",
    type: "aplicação",
    difficulty: "difícil",
    question: "Uma equipe monta uma arquitetura complexa combinando unidades autossuficientes, bem especificadas e testadas. Qual abordagem está sendo seguida?",
    options: [
      "Desenvolvimento Baseado em Componentes",
      "Cascata sem requisitos",
      "Relacionamento extend",
      "CANVAS sem refinamento"
    ],
    answer: 0,
    explanation: "O DBC constrói arquiteturas complexas a partir de componentes definidos, testados e autossuficientes."
  },
  {
    id: "as-045",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Avaliação de interfaces de componentes",
    type: "aplicação",
    difficulty: "média",
    question: "Um revisor rejeitou automaticamente um componente por possuir quatro interfaces, alegando um limite de três. Como essa decisão deve ser avaliada segundo o PDF?",
    options: [
      "Correta, pois alta coesão fixa exatamente três interfaces",
      "Incorreta, pois o material afirma que esse limite não existe",
      "Correta apenas para componentes reutilizáveis",
      "Incorreta porque componentes não podem possuir interface alguma"
    ],
    answer: 1,
    explanation: "O limite máximo de três interfaces é apresentado como uma afirmação falsa."
  },
  {
    id: "as-046",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Aplicação da arquitetura em camadas",
    type: "aplicação",
    difficulty: "difícil",
    question: "Uma camada recebe serviços da camada inferior e fornece seus próprios serviços à camada superior, preservando separação entre elas. Qual estilo está sendo aplicado?",
    options: [
      "Arquitetura em camadas",
      "Arquitetura de repositório",
      "Modelo Espiral",
      "Generalização UML"
    ],
    answer: 0,
    explanation: "A oferta de serviços à camada superior e o consumo da inferior caracterizam a arquitetura em camadas."
  },
  {
    id: "as-047",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Aplicação da arquitetura de repositório",
    type: "aplicação",
    difficulty: "difícil",
    question: "Vários módulos precisam trabalhar sobre dados mantidos em um único núcleo central. Qual estilo arquitetural corresponde a essa organização?",
    options: [
      "Arquitetura em camadas",
      "Repositório ou blackboard",
      "Cascata com retroalimentação",
      "Incremental"
    ],
    answer: 1,
    explanation: "O estilo de repositório é baseado na centralização dos dados em um único lugar."
  },
  {
    id: "as-048",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "MVC em sistema interativo",
    type: "aplicação",
    difficulty: "média",
    question: "Uma aplicação interativa precisa separar dados e lógica, controle de eventos e apresentação. Qual estilo citado no material atende a essa divisão?",
    options: [
      "MVC",
      "Somente arquitetura de repositório",
      "Cascata rígido",
      "Modelo CANVAS"
    ],
    answer: 0,
    explanation: "O MVC separa Model, Controller e View e é aplicado a sistemas interativos."
  },
  {
    id: "as-049",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Aplicação do CANVAS",
    type: "aplicação",
    difficulty: "média",
    question: "Uma equipe está organizando os nove blocos de seu modelo de negócio. Qual conjunto de perguntas deve orientar o agrupamento segundo o CANVAS do PDF?",
    options: [
      "Quem, o quê, quando, como e onde",
      "Model, View, Controller, include e extend",
      "Requisitos, design, implementação, teste e manutenção",
      "Coesão, interfaces, herança, risco e desempenho"
    ],
    answer: 0,
    explanation: "Os nove blocos são agrupados pelas perguntas fundamentais Quem?, O quê?, Quando?, Como? e Onde?."
  },
  {
    id: "as-050",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Aplicação do refinamento",
    type: "aplicação",
    difficulty: "difícil",
    question: "Os artefatos entregues deixam regras implícitas, obrigando o desenvolvedor a adivinhar elementos. Qual ação corrige o problema segundo o material?",
    options: [
      "Refinar progressivamente os artefatos de negócio e de sistema",
      "Remover as especificações existentes",
      "Limitar cada componente a três interfaces",
      "Trocar todo comportamento obrigatório por extend"
    ],
    answer: 0,
    explanation: "O refinamento deve detalhar os artefatos até que a implementação não dependa de inferências."
  },
  {
    id: "as-051",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Comparação - Cascata e Espiral",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Um resumo trocou as descrições: chamou o Cascata de iterativo com análise de riscos e o Espiral de sequencial rígido. Qual correção deve ser feita?",
    options: [
      "Manter as descrições, pois os modelos são equivalentes",
      "Cascata é sequencial; Espiral é iterativo e analisa riscos em cada ciclo",
      "Cascata entrega incrementos; Espiral proíbe ciclos",
      "Cascata e Espiral são estilos de dados centralizados"
    ],
    answer: 1,
    explanation: "O Cascata segue fases sequenciais, enquanto o Espiral combina iteração e análise de riscos."
  },
  {
    id: "as-052",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Erro comum - retroalimentação no Cascata",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "fácil",
    question: "A frase “nenhuma forma de Cascata permite voltar a uma fase anterior” ignora qual variação apresentada no PDF?",
    options: [
      "Cascata com retroalimentação",
      "Arquitetura de repositório",
      "MVC",
      "Generalização"
    ],
    answer: 0,
    explanation: "O Cascata com retroalimentação admite revisitar fases anteriores para pequenas revisões."
  },
  {
    id: "as-053",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Comparação - Incremental e Iterativo Incremental",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Qual comparação evita tratar Incremental e Iterativo e Incremental como descrições idênticas?",
    options: [
      "Incremental entrega partes funcionais; Iterativo e Incremental repete ciclos acrescentando funcionalidades",
      "Incremental analisa riscos; Iterativo e Incremental usa fases rígidas",
      "Incremental não entrega funções; Iterativo e Incremental só produz documentos",
      "Os dois proíbem entregas parciais"
    ],
    answer: 0,
    explanation: "O primeiro enfatiza entregas progressivas; o segundo combina repetição de ciclos com incrementos."
  },
  {
    id: "as-054",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Erro comum - riscos no Espiral",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Por que está errada a afirmação “o modelo Espiral não precisa considerar riscos durante os ciclos”?",
    options: [
      "Porque riscos são analisados em cada ciclo do Espiral",
      "Porque o Espiral possui somente a fase de manutenção",
      "Porque análise de riscos pertence exclusivamente ao CANVAS",
      "Porque o Espiral é uma arquitetura de dados centralizados"
    ],
    answer: 0,
    explanation: "A análise de riscos em cada ciclo é justamente uma característica central do Espiral."
  },
  {
    id: "as-055",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Pegadinha - include e extend",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "fácil",
    question: "Qual alternativa não inverte os significados de `include` e `extend`?",
    options: [
      "Include é opcional; extend é obrigatório",
      "Include e extend são sempre obrigatórios",
      "Include é obrigatório; extend é opcional",
      "Include representa herança; extend representa camadas"
    ],
    answer: 2,
    explanation: "Include sempre ocorre; extend acrescenta uma extensão que pode não acontecer."
  },
  {
    id: "as-056",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Erro comum - relacionamentos no estacionamento",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Um diagrama marcou “Gerar ticket impresso” como extend e “Gerar Fatura” como include. Qual ajuste corrige os dois erros?",
    options: [
      "Manter ambos, pois obrigatoriedade não altera o relacionamento",
      "Usar include para o ticket obrigatório e extend para a fatura opcional",
      "Usar generalização nos dois casos",
      "Usar extend nos dois casos"
    ],
    answer: 1,
    explanation: "O ticket é essencial à entrada; a fatura pode não ocorrer na saída."
  },
  {
    id: "as-057",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Comparação - generalização e include",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Um aluno usou `include` para indicar que um ator filho herda de um ator pai. Qual relação deveria ter sido usada?",
    options: [
      "Extend",
      "Generalização",
      "Incremental",
      "Refinamento"
    ],
    answer: 1,
    explanation: "Herança entre atores ou casos de uso é representada por generalização."
  },
  {
    id: "as-058",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Pegadinha - requisitos invertidos",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "fácil",
    question: "Qual frase apresenta as definições sem inverter requisitos funcionais e não funcionais?",
    options: [
      "Funcionais são restrições; não funcionais são serviços",
      "Funcionais dizem o que o sistema faz; não funcionais impõem restrições",
      "Os dois tipos descrevem somente disponibilidade",
      "Os dois tipos descrevem somente entradas e saídas"
    ],
    answer: 1,
    explanation: "Funcionais expressam ações e serviços; não funcionais tratam de restrições como desempenho."
  },
  {
    id: "as-059",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Comparação - exemplos de requisitos",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Qual classificação corrige a troca entre “gerar relatório diário” e “responder em 2 segundos”?",
    options: [
      "Relatório é não funcional; tempo é funcional",
      "Ambos são funcionais",
      "Relatório é funcional; tempo é não funcional",
      "Ambos são relacionamentos UML"
    ],
    answer: 2,
    explanation: "Gerar relatório é uma ação do sistema; o tempo de resposta é uma restrição de desempenho."
  },
  {
    id: "as-060",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Erro comum - descrição dos requisitos",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "A afirmação “funcionais não se relacionam às funções, enquanto não funcionais descrevem entradas e saídas” deve ser corrigida de que forma?",
    options: [
      "Funcionais descrevem serviços e reações; não funcionais descrevem restrições",
      "Funcionais e não funcionais são nomes diferentes para include",
      "Não funcionais descrevem somente telas da View",
      "Funcionais tratam apenas de disponibilidade"
    ],
    answer: 0,
    explanation: "A frase original troca as definições: serviços são funcionais, e restrições são não funcionais."
  },
  {
    id: "as-061",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Comparação - Controller e Model",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Qual alternativa corrige a troca de responsabilidades entre Controller e Model?",
    options: [
      "Controller encapsula todos os dados; Model apenas exibe a interface",
      "Controller interpreta eventos e solicita tarefas; Model encapsula dados e lógica",
      "Controller e Model servem somente para centralizar dados",
      "Model interpreta o usuário; Controller não participa do fluxo"
    ],
    answer: 1,
    explanation: "O Controller coordena entradas e requisições; o Model mantém dados, lógica e procedimentos."
  },
  {
    id: "as-062",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Erro comum - View processa a lógica",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "fácil",
    question: "Onde está o erro na frase “a View executa a lógica e o Model exibe a resposta ao usuário”?",
    options: [
      "A View exibe dados, enquanto o Model encapsula dados e lógica",
      "A View e o Model possuem exatamente a mesma função",
      "O Model é responsável somente por eventos de entrada",
      "A View deve substituir o Controller"
    ],
    answer: 0,
    explanation: "A frase troca as responsabilidades: apresentação é da View, e dados e lógica pertencem ao Model."
  },
  {
    id: "as-063",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Pegadinha - ordem do fluxo MVC",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Uma anotação registra o fluxo como `View → Model → Controller` após uma ação do usuário. Qual sequência está alinhada ao resumo?",
    options: [
      "Model → Controller → View",
      "Controller → Model → View",
      "View → Controller → Model",
      "Model → View → Controller"
    ],
    answer: 1,
    explanation: "O Controller interpreta a entrada, aciona o Model e processa a resposta para a View."
  },
  {
    id: "as-064",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Comparação - encapsulamento e independência",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Qual distinção entre encapsulamento e independência está correta?",
    options: [
      "Encapsulamento oculta a implementação; independência evita depender da implementação de outros",
      "Encapsulamento significa reutilizar; independência significa ter três interfaces",
      "Encapsulamento centraliza dados; independência cria fases sequenciais",
      "Os dois princípios exigem expor o funcionamento interno"
    ],
    answer: 0,
    explanation: "Encapsular protege detalhes internos; ser independente reduz dependências de implementação externas."
  },
  {
    id: "as-065",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Comparação - reusabilidade e independência",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Um aluno chamou de independência o uso de um componente em vários sistemas e de reusabilidade a ausência de dependência dos outros. Como corrigir?",
    options: [
      "Trocar os nomes: vários sistemas indicam reusabilidade; não depender dos outros indica independência",
      "Manter os nomes, pois os princípios são sinônimos",
      "Substituir os dois nomes por encapsulamento",
      "Classificar ambos como arquitetura em camadas"
    ],
    answer: 0,
    explanation: "Reusabilidade trata do uso em contextos diferentes; independência trata da dependência de implementação."
  },
  {
    id: "as-066",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Erro comum - comparação de estilos",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "fácil",
    question: "Um aluno afirmou que estilos arquiteturais não podem ser classificados por uso, vantagens e desvantagens. Qual correção está de acordo com o PDF?",
    options: [
      "A afirmação é falsa: uso, vantagens e desvantagens podem orientar a classificação dos estilos",
      "A afirmação é verdadeira: estilos só podem ser classificados pela linguagem usada",
      "A afirmação é verdadeira apenas para MVC e arquitetura em camadas",
      "A afirmação é falsa porque todos os estilos possuem exatamente as mesmas características"
    ],
    answer: 0,
    explanation: "O material afirma que os estilos arquiteturais podem ser classificados considerando uso, vantagens e desvantagens."
  },
  {
    id: "as-067",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Erro comum - forma dos componentes",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Por que é incorreto afirmar que um componente de software só pode ser um objeto isolado?",
    options: [
      "Porque também pode ser conjunto de objetos, sistema ou implementação autossuficiente",
      "Porque componentes só podem ser fases do Cascata",
      "Porque todo componente precisa ser um ator UML",
      "Porque componentes são apenas perguntas do CANVAS"
    ],
    answer: 0,
    explanation: "A definição do PDF admite várias formas de unidade independente e autossuficiente."
  },
  {
    id: "as-068",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Comparação - camadas e repositório",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Qual comparação evita atribuir dados centralizados à arquitetura em camadas?",
    options: [
      "Camadas enfatiza separação e independência; repositório enfatiza dados centralizados",
      "Camadas e repositório são definidos apenas pela análise de riscos",
      "Camadas centraliza dados; repositório separa níveis superiores e inferiores",
      "Os dois estilos têm como característica principal o relacionamento extend"
    ],
    answer: 0,
    explanation: "Separação caracteriza camadas; um núcleo único de dados caracteriza repositório ou blackboard."
  },
  {
    id: "as-069",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Erro comum - direção dos serviços em camadas",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Uma descrição diz que cada camada consome serviços da superior e oferece serviços à inferior. Como corrigir a direção?",
    options: [
      "Cada camada oferece à superior e consome da inferior",
      "Cada camada oferece e consome somente da superior",
      "Cada camada acessa apenas o CANVAS",
      "Não há relação de serviços entre as camadas"
    ],
    answer: 0,
    explanation: "No material, a camada fornece serviços acima e utiliza serviços da camada abaixo."
  },
  {
    id: "as-070",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Pegadinha - dados em um único lugar",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "A afirmação “dados em um único lugar definem arquitetura em camadas” deve ser corrigida para qual estilo?",
    options: [
      "Repositório ou blackboard",
      "MVC",
      "Cascata com retroalimentação",
      "Incremental"
    ],
    answer: 0,
    explanation: "Dados centralizados pertencem à arquitetura de repositório, não à arquitetura em camadas."
  },
  {
    id: "as-071",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Comparação - MVC e repositório",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Qual associação entre estilo e característica não está trocada?",
    options: [
      "MVC — dados centralizados; Repositório — interface interativa",
      "MVC — sistemas interativos; Repositório — dados centralizados",
      "MVC — fases sequenciais; Repositório — análise de riscos",
      "MVC — nove blocos; Repositório — herança de atores"
    ],
    answer: 1,
    explanation: "MVC é usado em sistemas interativos; repositório organiza dados em um núcleo central."
  },
  {
    id: "as-072",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Pegadinha - perguntas do CANVAS",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "fácil",
    question: "Qual conjunto pertence ao CANVAS, sem misturar componentes MVC ou fases do Cascata?",
    options: [
      "Quem, o quê, quando, como e onde",
      "Model, View, Controller, quando e onde",
      "Requisitos, design, implementação, teste e manutenção",
      "Include, extend, generalização, Model e View"
    ],
    answer: 0,
    explanation: "O PDF agrupa os nove blocos pelas cinco perguntas fundamentais do negócio."
  },
  {
    id: "as-073",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Erro comum - alcance do refinamento",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Por que é insuficiente refinar apenas os artefatos de negócio e deixar os artefatos de sistema vagos?",
    options: [
      "Porque ambos devem ser detalhados para que o desenvolvedor não precise inferir elementos",
      "Porque somente artefatos de sistema podem ser refinados",
      "Porque refinamento elimina todas as especificações",
      "Porque artefatos vagos aumentam a reusabilidade"
    ],
    answer: 0,
    explanation: "O refinamento abrange negócio e sistema e deve remover a necessidade de inferência na implementação."
  },
  {
    id: "as-074",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Erro comum - início do Cascata",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Um aluno colocou teste como primeiro estágio de um novo sistema no Cascata. Qual fase deve ocupar essa posição?",
    options: [
      "Manutenção",
      "Definição de requisitos",
      "Implementação",
      "Análise de riscos"
    ],
    answer: 1,
    explanation: "A definição de requisitos inicia a sequência do modelo Cascata."
  },
  {
    id: "as-075",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Pegadinha - escopo do DBC",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Considere: I. DBC permite construir arquiteturas complexas com unidades bem especificadas e testadas. II. Componentes podem ser objetos, conjuntos de objetos, sistemas ou implementações autossuficientes. Qual avaliação está correta?",
    options: [
      "Apenas I é verdadeira",
      "Apenas II é verdadeira",
      "I e II são verdadeiras",
      "I e II são falsas"
    ],
    answer: 2,
    explanation: "As duas afirmações correspondem às características do DBC e à definição ampla de componente."
  },
  {
    id: "as-076",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Modelos de desenvolvimento",
    type: "simulado_prova",
    difficulty: "média",
    question: "Considere: I. Cascata organiza fases sequenciais e rígidas. II. Cascata com retroalimentação permite revisitar fases. III. Espiral inclui análise de riscos em cada ciclo. Quais estão corretas?",
    options: [
      "Apenas I e II",
      "Apenas I e III",
      "Apenas II e III",
      "I, II e III"
    ],
    answer: 3,
    explanation: "As três afirmações reproduzem as características dos modelos descritos no PDF."
  },
  {
    id: "as-077",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Incremental e Iterativo Incremental",
    type: "simulado_prova",
    difficulty: "média",
    question: "Avalie: I. Incremental entrega partes funcionais progressivas. II. Iterativo e Incremental repete iterações acrescentando funcionalidades. III. Incremental proíbe entregas parciais. Quais estão corretas?",
    options: [
      "Apenas I e II",
      "Apenas I e III",
      "Apenas II e III",
      "I, II e III"
    ],
    answer: 0,
    explanation: "I e II estão corretas; entregas parciais são justamente uma característica do Incremental."
  },
  {
    id: "as-078",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Seleção de três modelos",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Associe os projetos: A tem requisitos estáveis e é simples; B precisa de pequenas revisões de fases anteriores; C é complexo e orientado a riscos. Quais modelos atendem A, B e C?",
    options: [
      "Espiral, Incremental e Cascata",
      "Cascata, Cascata com retroalimentação e Espiral",
      "Incremental, Espiral e Cascata",
      "Cascata com retroalimentação, MVC e CANVAS"
    ],
    answer: 1,
    explanation: "Os cenários correspondem, respectivamente, ao Cascata, à sua variação com retorno e ao Espiral."
  },
  {
    id: "as-079",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Ordem das fases do Cascata",
    type: "simulado_prova",
    difficulty: "fácil",
    question: "Qual sequência representa corretamente as fases do Cascata apresentadas no resumo?",
    options: [
      "Requisitos → Design → Implementação → Teste → Manutenção",
      "Teste → Requisitos → Manutenção → Design → Implementação",
      "Design → Riscos → Incremento → Requisitos → Teste",
      "Manutenção → Implementação → Teste → Design → Requisitos"
    ],
    answer: 0,
    explanation: "O fluxo do Cascata começa nos requisitos e termina na manutenção."
  },
  {
    id: "as-080",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Relacionamentos de casos de uso",
    type: "simulado_prova",
    difficulty: "média",
    question: "Considere: I. Include representa comportamento obrigatório. II. Extend representa comportamento opcional. III. Generalização representa herança. Quais estão corretas?",
    options: [
      "Apenas I",
      "Apenas I e II",
      "Apenas II e III",
      "I, II e III"
    ],
    answer: 3,
    explanation: "As três relações estão associadas corretamente às suas finalidades UML."
  },
  {
    id: "as-081",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Casos de uso do estacionamento",
    type: "simulado_prova",
    difficulty: "fácil",
    question: "No estacionamento, “Gerar ticket impresso” é essencial à entrada, enquanto “Gerar Fatura” pode não ocorrer na saída. Quais relações devem ser usadas, respectivamente?",
    options: [
      "Extend e include",
      "Include e extend",
      "Generalização e include",
      "Include e generalização"
    ],
    answer: 1,
    explanation: "O ticket obrigatório usa include; a fatura opcional usa extend."
  },
  {
    id: "as-082",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Definição dos requisitos",
    type: "simulado_prova",
    difficulty: "média",
    question: "Analise: I. Requisitos funcionais declaram serviços e reações do sistema. II. Não funcionais impõem restrições de timing, desempenho e padrões. III. Disponibilidade é sempre um requisito funcional. Quais estão corretas?",
    options: [
      "Apenas I e II",
      "Apenas I e III",
      "Apenas II e III",
      "I, II e III"
    ],
    answer: 0,
    explanation: "I e II estão corretas; disponibilidade é uma restrição não funcional."
  },
  {
    id: "as-083",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Classificação de requisitos",
    type: "simulado_prova",
    difficulty: "média",
    question: "Uma tabela marcou como funcionais os quatro itens: registrar entrada, gerar relatório, disponibilidade de 99% e resposta em 2 segundos. Qual revisão torna a tabela correta?",
    options: [
      "Manter os quatro como funcionais",
      "Mover registro e relatório para não funcionais",
      "Manter registro e relatório como funcionais e mover disponibilidade e tempo para não funcionais",
      "Classificar os quatro como não funcionais"
    ],
    answer: 2,
    explanation: "Os dois primeiros descrevem ações; os dois últimos estabelecem restrições de qualidade."
  },
  {
    id: "as-084",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Responsabilidades no MVC",
    type: "simulado_prova",
    difficulty: "fácil",
    question: "Considere: I. Controller interpreta eventos e aciona o Model. II. Model encapsula dados e funções. III. View exibe dados ao usuário. Quais estão corretas?",
    options: [
      "Apenas I e II",
      "Apenas I e III",
      "Apenas II e III",
      "I, II e III"
    ],
    answer: 3,
    explanation: "As três responsabilidades correspondem à divisão apresentada para o MVC."
  },
  {
    id: "as-085",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Fluxo de uma interação MVC",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Uma ação do usuário precisa ser interpretada, solicitar uma tarefa sobre os dados e então produzir uma tela. Qual encadeamento de responsabilidades está correto?",
    options: [
      "View interpreta → Controller armazena → Model exibe",
      "Controller interpreta → Model processa → View exibe",
      "Model interpreta → View processa → Controller exibe",
      "View processa → Model interpreta → Controller exibe"
    ],
    answer: 1,
    explanation: "O Controller recebe a entrada, o Model executa a lógica e a View apresenta a resposta."
  },
  {
    id: "as-086",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Natureza dos componentes",
    type: "simulado_prova",
    difficulty: "média",
    question: "Avalie: I. Um componente é uma unidade independente e autossuficiente. II. Pode ser objeto, conjunto de objetos, sistema ou implementação. III. Deve possuir exatamente três interfaces. Quais estão corretas?",
    options: [
      "Apenas I e II",
      "Apenas I e III",
      "Apenas II e III",
      "I, II e III"
    ],
    answer: 0,
    explanation: "I e II estão corretas; o material rejeita um limite fixo de três interfaces."
  },
  {
    id: "as-087",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Princípios dos componentes",
    type: "simulado_prova",
    difficulty: "média",
    question: "Associe: (1) depender da interface, não da implementação; (2) usar em diferentes sistemas; (3) não depender da implementação de outros. Qual sequência identifica os princípios?",
    options: [
      "Independência, encapsulamento e reusabilidade",
      "Encapsulamento, reusabilidade e independência",
      "Reusabilidade, independência e encapsulamento",
      "Encapsulamento, independência e generalização"
    ],
    answer: 1,
    explanation: "As descrições correspondem a encapsulamento, reusabilidade e independência."
  },
  {
    id: "as-088",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Desenvolvimento Baseado em Componentes",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Em uma revisão sobre DBC e componentes, qual afirmação deve ser rejeitada?",
    options: [
      "Arquiteturas complexas podem ser construídas com unidades bem especificadas e testadas",
      "Componentes podem ser objetos, conjuntos de objetos, sistemas ou implementações autossuficientes",
      "Todo componente deve possuir exatamente três interfaces",
      "Um componente pode constituir uma unidade independente"
    ],
    answer: 2,
    explanation: "O material não estabelece um limite fixo de três interfaces; as demais afirmações são compatíveis com DBC."
  },
  {
    id: "as-089",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Encapsulamento e interfaces",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Analise: I. Encapsulamento oculta o funcionamento interno. II. Alta coesão limita todo componente a três interfaces. III. O usuário pode depender apenas da especificação. Quais estão corretas?",
    options: [
      "Apenas I e II",
      "Apenas I e III",
      "Apenas II e III",
      "I, II e III"
    ],
    answer: 1,
    explanation: "I e III descrevem encapsulamento; o suposto limite de interfaces é falso."
  },
  {
    id: "as-090",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Estilos arquiteturais",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Considere: I. Dados em um único lugar definem arquitetura em camadas. II. Estilos podem ser classificados por uso, vantagens e desvantagens. III. Repositório é baseado em dados centralizados. Quais estão corretas?",
    options: [
      "Apenas I e II",
      "Apenas I e III",
      "Apenas II e III",
      "I, II e III"
    ],
    answer: 2,
    explanation: "II e III estão corretas; dados centralizados caracterizam repositório, não camadas."
  },
  {
    id: "as-091",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Arquitetura em camadas",
    type: "simulado_prova",
    difficulty: "média",
    question: "Avalie: I. Separação e independência são características centrais das camadas. II. Cada camada oferece serviços à superior e consome da inferior. III. Um repositório central é a principal característica das camadas. Quais estão corretas?",
    options: [
      "Apenas I e II",
      "Apenas I e III",
      "Apenas II e III",
      "I, II e III"
    ],
    answer: 0,
    explanation: "I e II descrevem camadas; centralização dos dados pertence ao estilo de repositório."
  },
  {
    id: "as-092",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Afirmativas sobre DBC",
    type: "simulado_prova",
    difficulty: "média",
    question: "Sobre Desenvolvimento Baseado em Componentes, analise: I. Arquiteturas complexas podem ser formadas por unidades bem especificadas e testadas. II. O DBC focaliza a decomposição da funcionalidade em componentes lógicos. III. Um componente só pode ser um objeto isolado. Quais afirmações estão corretas?",
    options: [
      "Apenas I e II",
      "Apenas I e III",
      "Apenas II e III",
      "I, II e III"
    ],
    answer: 0,
    explanation: "I e II correspondem ao DBC; III é falsa porque um componente também pode ser conjunto de objetos, sistema ou outra implementação autossuficiente."
  },
  {
    id: "as-093",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Refinamento",
    type: "simulado_prova",
    difficulty: "fácil",
    question: "Considere: I. Refinamento detalha progressivamente os artefatos. II. Deve abranger negócio e sistema. III. Busca evitar que o desenvolvedor precise inferir elementos. Quais estão corretas?",
    options: [
      "Apenas I e II",
      "Apenas I e III",
      "Apenas II e III",
      "I, II e III"
    ],
    answer: 3,
    explanation: "As três afirmações compõem a definição e o objetivo do refinamento no material."
  },
  {
    id: "as-094",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Modelo e requisito",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Um projeto complexo exige análise de riscos em ciclos e estabelece resposta máxima de 2 segundos. Qual par classifica corretamente o modelo e o requisito?",
    options: [
      "Cascata e requisito funcional",
      "Espiral e requisito não funcional",
      "Incremental e requisito funcional",
      "Cascata com retroalimentação e include"
    ],
    answer: 1,
    explanation: "Análise cíclica de riscos indica Espiral; tempo de resposta é restrição não funcional."
  },
  {
    id: "as-095",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "UML e MVC",
    type: "simulado_prova",
    difficulty: "média",
    question: "Qual par associa corretamente um comportamento obrigatório de caso de uso e o componente que interpreta eventos de entrada?",
    options: [
      "Extend e Model",
      "Include e Controller",
      "Generalização e View",
      "Include e Model"
    ],
    answer: 1,
    explanation: "Include representa obrigatoriedade, e Controller interpreta as ações do usuário."
  },
  {
    id: "as-096",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Componentes e estilos",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Um módulo é usado em vários sistemas, enquanto a arquitetura mantém dados em um único núcleo. Quais conceitos identificam essas duas características?",
    options: [
      "Independência e camadas",
      "Reusabilidade e repositório",
      "Encapsulamento e Cascata",
      "Generalização e MVC"
    ],
    answer: 1,
    explanation: "Uso em diferentes sistemas é reusabilidade; dados centralizados caracterizam repositório."
  },
  {
    id: "as-097",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Associação de estilos arquiteturais",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Associe: (1) separa Model, View e Controller em sistema interativo; (2) mantém dados centralizados; (3) separa níveis que oferecem serviços à camada superior. Qual sequência está correta?",
    options: [
      "MVC, Repositório e Camadas",
      "Repositório, Camadas e MVC",
      "Camadas, MVC e Repositório",
      "MVC, Camadas e Repositório"
    ],
    answer: 0,
    explanation: "As descrições correspondem, respectivamente, a MVC, Repositório e Arquitetura em Camadas."
  },
  {
    id: "as-098",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Requisitos e casos de uso",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Considere: I. Comportamento essencial usa include. II. Comportamento opcional usa extend. III. Serviço fornecido é requisito funcional. IV. Restrição de desempenho é não funcional. Quais estão corretas?",
    options: [
      "Apenas I e II",
      "Apenas I, II e III",
      "Apenas II, III e IV",
      "I, II, III e IV"
    ],
    answer: 3,
    explanation: "As quatro associações estão de acordo com as definições de UML e requisitos do PDF."
  },
  {
    id: "as-099",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Tabela dos modelos de desenvolvimento",
    type: "simulado_prova",
    difficulty: "média",
    question: "Qual linha apresenta uma associação incorreta?",
    options: [
      "Cascata — requisitos bem definidos e projetos simples",
      "Espiral — projetos complexos com riscos",
      "Incremental — entregas funcionais progressivas",
      "Cascata com retroalimentação — retorno a fases anteriores proibido"
    ],
    answer: 3,
    explanation: "A retroalimentação existe justamente para permitir pequenas revisões em fases anteriores."
  },
  {
    id: "as-100",
    subject: "Arquitetura de Sistemas",
    biome: "Cânion das Arquiteturas",
    topic: "Revisão integrada",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Avalie: I. Cascata começa pela definição de requisitos. II. Include representa comportamento obrigatório. III. Model encapsula dados e lógica. IV. Refinamento reduz a necessidade de inferência. Quais estão corretas?",
    options: [
      "Apenas I e II",
      "Apenas I, II e III",
      "Apenas II, III e IV",
      "I, II, III e IV"
    ],
    answer: 3,
    explanation: "As quatro afirmações retomam corretamente pontos centrais do material."
  },
  {
    id: "co-001",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Componentes da inteligência emocional",
    type: "conceitual",
    difficulty: "difícil",
    question: "Qual conjunto reúne somente componentes da inteligência emocional apresentados no PDF?",
    options: [
      "Autoconhecimento, autocontrole, automotivação, empatia e habilidades sociais",
      "Percepção seletiva, filtro da mensagem, poder coercitivo, empatia e burocracia",
      "Autocontrole, autoridade tradicional, liderança liberal, escuta ativa e recompensa",
      "Automotivação, poder legítimo, cultura homogênea, filtro e autocracia"
    ],
    answer: 0,
    explanation: "O material apresenta esses cinco elementos como componentes da inteligência emocional."
  },
  {
    id: "co-002",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Autoconhecimento",
    type: "conceitual",
    difficulty: "fácil",
    question: "O que o autoconhecimento permite reconhecer?",
    options: [
      "Somente as emoções das outras pessoas",
      "As próprias emoções e os efeitos que elas produzem",
      "A posição formal de cada pessoa na hierarquia",
      "Apenas recompensas e punições disponíveis"
    ],
    answer: 1,
    explanation: "Autoconhecimento é reconhecer as próprias emoções e compreender seus efeitos."
  },
  {
    id: "co-003",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Autocontrole",
    type: "conceitual",
    difficulty: "fácil",
    question: "Qual função pertence ao autocontrole emocional?",
    options: [
      "Filtrar mensagens para agradar superiores",
      "Decidir sozinho sem consultar a equipe",
      "Gerenciar impulsos e emoções destrutivas",
      "Obter obediência por posição formal"
    ],
    answer: 2,
    explanation: "Autocontrole envolve administrar impulsos e emoções que podem prejudicar a conduta."
  },
  {
    id: "co-004",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Automotivação",
    type: "conceitual",
    difficulty: "fácil",
    question: "O que distingue a automotivação das recompensas externas?",
    options: [
      "Ela depende sempre de bônus e promoções",
      "Ela exige ameaça de punição",
      "Ela resulta apenas da autoridade do cargo",
      "Ela se apoia em razões internas para persistir"
    ],
    answer: 3,
    explanation: "Automotivação é sustentada por motivos internos, mesmo sem reconhecimento imediato."
  },
  {
    id: "co-005",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Empatia",
    type: "conceitual",
    difficulty: "fácil",
    question: "Qual elemento torna a empatia diferente de uma simples observação distante?",
    options: [
      "Compreender as emoções do outro com interesse legítimo e sem julgamento",
      "Aplicar punições para modificar o comportamento",
      "Manter os relacionamentos sob controle burocrático",
      "Ouvir apenas informações que confirmam crenças pessoais"
    ],
    answer: 0,
    explanation: "Empatia requer compreensão genuína do outro, solidariedade e ausência de julgamento."
  },
  {
    id: "co-006",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Habilidades sociais",
    type: "conceitual",
    difficulty: "fácil",
    question: "Que capacidade é associada às habilidades sociais dentro da inteligência emocional?",
    options: [
      "Resistir a mudanças para preservar rotinas",
      "Gerenciar relacionamentos e redes, incluindo conflitos e equipes",
      "Centralizar toda decisão sem consultar o grupo",
      "Distorcer informações durante a comunicação"
    ],
    answer: 1,
    explanation: "Habilidades sociais abrangem a gestão de relações, redes, equipes e conflitos."
  },
  {
    id: "co-007",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Adaptabilidade",
    type: "conceitual",
    difficulty: "fácil",
    question: "Qual postura contradiz a adaptabilidade defendida no material?",
    options: [
      "Aprendizado e desenvolvimento pessoal contínuos",
      "Busca constante por desenvolvimento pessoal",
      "Resistência às mudanças até que se tornem inevitáveis",
      "Abertura ao aprendizado contínuo"
    ],
    answer: 2,
    explanation: "Resistir até não haver alternativa contraria a abertura ao aprendizado e à mudança."
  },
  {
    id: "co-008",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Cultura de inovação",
    type: "conceitual",
    difficulty: "média",
    question: "Uma organização conectou os processos de aprendizagem entre áreas, mas manteve o conhecimento preso a cada pessoa. Qual elemento ainda falta para consolidar a cultura de inovação?",
    options: [
      "Processos de aprendizagem isolados entre si",
      "Separação das pessoas para evitar troca de experiências",
      "Ênfase exclusiva na inteligência técnica, sem dimensão emocional",
      "Transferência de conhecimento entre as pessoas"
    ],
    answer: 3,
    explanation: "Inovação exige circulação de conhecimento e processos de aprendizagem conectados."
  },
  {
    id: "co-009",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Percepção seletiva",
    type: "conceitual",
    difficulty: "fácil",
    question: "Quais fatores orientam o filtro produzido pela percepção seletiva?",
    options: [
      "Padrões pessoais de referência, cultura e influências sociais",
      "Somente a posição formal na hierarquia",
      "Apenas recompensas financeiras",
      "Exclusivamente regras e procedimentos burocráticos"
    ],
    answer: 0,
    explanation: "A percepção seletiva filtra informações conforme referências pessoais, culturais e sociais."
  },
  {
    id: "co-010",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Escuta ativa",
    type: "conceitual",
    difficulty: "média",
    question: "Qual comparação diferencia escuta ativa de percepção seletiva?",
    options: [
      "As duas filtram a mensagem por crenças pessoais",
      "A escuta ativa foca o interlocutor sem julgamento; a percepção seletiva filtra por referências pessoais",
      "A escuta ativa distorce o conteúdo; a percepção seletiva fornece feedback",
      "A escuta ativa usa ameaças; a percepção seletiva oferece recompensas"
    ],
    answer: 1,
    explanation: "Escuta ativa exige atenção plena ao interlocutor e suspensão de julgamentos."
  },
  {
    id: "co-011",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Retroação na comunicação",
    type: "conceitual",
    difficulty: "fácil",
    question: "Qual função a retroação ou feedback exerce no processo de comunicação?",
    options: [
      "Ocultar o conteúdo para impedir qualquer retorno",
      "Filtrar somente informações compatíveis com preconceitos",
      "Responder ao emissor sobre o efeito produzido pela mensagem",
      "Transformar toda mensagem em uma ameaça coercitiva"
    ],
    answer: 2,
    explanation: "A retroação informa ao emissor como sua mensagem foi recebida ou que efeito gerou."
  },
  {
    id: "co-012",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Filtro da mensagem",
    type: "conceitual",
    difficulty: "média",
    question: "O filtro da mensagem exige necessariamente intenção de manipular?",
    options: [
      "Sim; todo filtro é obrigatoriamente uma fraude planejada",
      "Não; porque filtro significa apenas escuta ativa",
      "Sim; e ocorre somente em lideranças democráticas",
      "Não; a distorção do conteúdo pode ser intencional ou não"
    ],
    answer: 3,
    explanation: "O PDF define filtro como distorção intencional ou não do conteúdo da mensagem."
  },
  {
    id: "co-013",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Gestão emocional e aprendizagem",
    type: "conceitual",
    difficulty: "difícil",
    question: "Qual ideia comum liga a resposta à sobrecarga e a recepção de feedback crítico?",
    options: [
      "Reconhecer a situação e reorganizar a ação em busca de melhoria",
      "Ignorar pressão e crítica para evitar desconforto",
      "Reagir impulsivamente para encerrar o problema",
      "Transferir toda responsabilidade para a equipe"
    ],
    answer: 0,
    explanation: "As respostas inteligentes envolvem reconhecer o problema, refletir e ajustar prioridades ou práticas."
  },
  {
    id: "co-014",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Poder coercitivo",
    type: "conceitual",
    difficulty: "fácil",
    question: "Por qual mecanismo o poder coercitivo obtém influência?",
    options: [
      "Conhecimento técnico",
      "Punição, ameaça ou medo",
      "Admiração e identificação",
      "Benefícios e prêmios"
    ],
    answer: 1,
    explanation: "O poder coercitivo é exercido pela possibilidade de punição, ameaça ou medo."
  },
  {
    id: "co-015",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Poder de recompensa",
    type: "conceitual",
    difficulty: "fácil",
    question: "Qual recurso fundamenta o poder de recompensa?",
    options: [
      "Tradição familiar e herança",
      "Ameaça de demissão",
      "Benefícios, bônus, promoções ou prêmios",
      "Ausência completa de controle"
    ],
    answer: 2,
    explanation: "Esse poder influencia pela capacidade de oferecer recompensas e benefícios."
  },
  {
    id: "co-016",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Poder legítimo",
    type: "conceitual",
    difficulty: "fácil",
    question: "De onde deriva o poder legítimo na classificação de French e Raven?",
    options: [
      "Da expertise técnica reconhecida",
      "Do carisma sem vínculo formal",
      "Da capacidade de oferecer aprendizado contínuo",
      "Do cargo ou posição formal na hierarquia"
    ],
    answer: 3,
    explanation: "O poder legítimo decorre da posição formal ocupada na estrutura hierárquica."
  },
  {
    id: "co-017",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Poder de especialista",
    type: "conceitual",
    difficulty: "fácil",
    question: "Qual fonte de influência caracteriza o poder de especialista?",
    options: [
      "Conhecimento técnico ou expertise",
      "Medo de punição",
      "Cargo formal",
      "Herança familiar"
    ],
    answer: 0,
    explanation: "O especialista influencia porque seu conhecimento é reconhecido e consultado."
  },
  {
    id: "co-018",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Poder de referência",
    type: "conceitual",
    difficulty: "fácil",
    question: "O que impede confundir poder de referência com poder legítimo?",
    options: [
      "Referência depende de punição; legítimo depende de bônus",
      "Referência nasce de admiração e identificação; legítimo decorre do cargo",
      "Referência vem da hierarquia; legítimo vem da expertise",
      "Os dois são exatamente a mesma base de poder"
    ],
    answer: 1,
    explanation: "A referência é relacional e carismática, enquanto o poder legítimo se apoia na posição formal."
  },
  {
    id: "co-019",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Liderança democrática",
    type: "conceitual",
    difficulty: "fácil",
    question: "Qual processo decisório caracteriza a liderança democrática?",
    options: [
      "Decisão exclusiva do líder sem consulta",
      "Delegação total sem qualquer controle",
      "Participação e consulta à equipe antes da decisão",
      "Obediência baseada apenas em regras rígidas"
    ],
    answer: 2,
    explanation: "O líder democrático ouve e envolve a equipe no processo decisório."
  },
  {
    id: "co-020",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Lideranças autocrática e liberal",
    type: "conceitual",
    difficulty: "difícil",
    question: "Dois líderes representam extremos de controle: um decide sem consultar; o outro entrega as decisões ao grupo sem controle direto. Quais estilos são esses, nessa ordem?",
    options: [
      "Democrática e burocrática",
      "Liberal e autocrática",
      "Carismática e democrática",
      "Autocrática e liberal"
    ],
    answer: 3,
    explanation: "A autocrática concentra decisões no líder; a liberal transfere decisões ao grupo."
  },
  {
    id: "co-021",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Lideranças carismática e burocrática",
    type: "conceitual",
    difficulty: "fácil",
    question: "Qual comparação entre liderança carismática e burocrática está correta?",
    options: [
      "A carismática inspira por visão; a burocrática prioriza regras e procedimentos",
      "A carismática ameaça; a burocrática oferece bônus",
      "A carismática segue apenas o cargo; a burocrática delega sem controle",
      "As duas dependem exclusivamente de tradição familiar"
    ],
    answer: 0,
    explanation: "Carisma e visão mobilizam seguidores; a liderança burocrática enfatiza normas rígidas."
  },
  {
    id: "co-022",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Autoridades de Weber",
    type: "conceitual",
    difficulty: "fácil",
    question: "Qual associação entre as autoridades de Weber está integralmente correta?",
    options: [
      "Tradicional — expertise; Legal-Racional — admiração; Carismática — punição",
      "Tradicional — herança; Legal-Racional — cargo e normas; Carismática — reconhecimento dos liderados",
      "Tradicional — bônus; Legal-Racional — família; Carismática — regras rígidas",
      "Tradicional — cargo; Legal-Racional — herança; Carismática — estabilidade"
    ],
    answer: 1,
    explanation: "Weber distingue tradição herdada, legitimidade formal e reconhecimento carismático."
  },
  {
    id: "co-023",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Conduta antiética e civilidade",
    type: "conceitual",
    difficulty: "fácil",
    question: "Qual comparação entre conduta antiética e civilidade está correta?",
    options: [
      "A antiética fortalece o clima; a civilidade gera informações falsas",
      "A antiética é sinônimo de autocontrole; a civilidade usa ameaças",
      "A antiética destrói o espírito organizacional; a civilidade melhora clima e relações",
      "As duas aumentam a desconfiança como objetivo"
    ],
    answer: 2,
    explanation: "Condutas antiéticas prejudicam o ambiente; civilidade promove respeito, calma e melhores relações."
  },
  {
    id: "co-024",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Diversidade e sinergia",
    type: "conceitual",
    difficulty: "difícil",
    question: "Qual combinação favorece diversidade organizacional e sinergia positiva?",
    options: [
      "Separar trabalho por gênero e estimular desconfiança",
      "Defender cultura homogênea e evitar qualquer conflito",
      "Centralizar toda liderança e impedir aprendizagem",
      "Desenvolver lideranças para compreender a diversidade e compartilhar uma missão"
    ],
    answer: 3,
    explanation: "Valorizar diversidade exige liderança preparada; sinergia nasce de missão e propósito compartilhados."
  },
  {
    id: "co-025",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Desempenho das equipes",
    type: "conceitual",
    difficulty: "difícil",
    question: "Qual contraste diferencia corretamente equipes de alta e de baixa performance?",
    options: [
      "Alta: visão, adaptação e aprendizagem; baixa: apatia, morosidade e erros constantes",
      "Alta: desconfiança e liderança centralizada; baixa: flexibilidade e propósito",
      "Alta: ações postergadas; baixa: aprendizagem contínua",
      "Alta e baixa possuem os mesmos indicadores"
    ],
    answer: 0,
    explanation: "O PDF associa propósito, flexibilidade e aprendizagem ao alto desempenho e apatia e erros ao baixo."
  },
  {
    id: "co-026",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Aplicação do autoconhecimento",
    type: "aplicação",
    difficulty: "fácil",
    question: "Antes de uma apresentação, uma profissional percebe que costuma ficar ansiosa e reconhece como isso afeta sua fala. Qual componente da inteligência emocional está usando?",
    options: [
      "Autoconhecimento",
      "Poder legítimo",
      "Filtro da mensagem",
      "Liderança liberal"
    ],
    answer: 0,
    explanation: "Identificar a própria ansiedade e seus efeitos é uma aplicação de autoconhecimento."
  },
  {
    id: "co-027",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Aplicação do autocontrole",
    type: "aplicação",
    difficulty: "fácil",
    question: "Durante um conflito, um funcionário percebe a irritação, evita reagir impulsivamente e mantém a calma. Qual habilidade aparece principalmente?",
    options: [
      "Automotivação",
      "Autocontrole",
      "Percepção seletiva",
      "Poder de recompensa"
    ],
    answer: 1,
    explanation: "Controlar impulsos e emoções destrutivas em um conflito demonstra autocontrole."
  },
  {
    id: "co-028",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Aplicação da automotivação",
    type: "aplicação",
    difficulty: "média",
    question: "Uma pessoa continua empenhada em uma tarefa importante mesmo sem bônus ou reconhecimento imediato. Qual componente explica essa persistência?",
    options: [
      "Poder coercitivo",
      "Autoridade tradicional",
      "Automotivação",
      "Liderança burocrática"
    ],
    answer: 2,
    explanation: "Persistir por razões internas, sem depender de recompensa externa, caracteriza automotivação."
  },
  {
    id: "co-029",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Aplicação da empatia",
    type: "aplicação",
    difficulty: "difícil",
    question: "Um colega relata uma dificuldade. A outra pessoa procura compreender suas emoções, demonstra interesse legítimo e evita julgá-lo. Qual componente está mais evidente?",
    options: [
      "Autocracia",
      "Poder especialista",
      "Filtro da mensagem",
      "Empatia"
    ],
    answer: 3,
    explanation: "Compreender o outro com interesse genuíno e sem julgamento é empatia."
  },
  {
    id: "co-030",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Aplicação das habilidades sociais",
    type: "aplicação",
    difficulty: "média",
    question: "Uma coordenadora aproxima duas áreas em conflito, fortalece os relacionamentos e ajuda a equipe a cooperar. Qual componente da inteligência emocional está aplicando?",
    options: [
      "Habilidades sociais",
      "Percepção seletiva",
      "Poder coercitivo",
      "Autoridade legal-racional"
    ],
    answer: 0,
    explanation: "Gerenciar relacionamentos, redes, equipes e conflitos envolve habilidades sociais."
  },
  {
    id: "co-031",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Desenvolvimento da adaptabilidade",
    type: "aplicação",
    difficulty: "fácil",
    question: "Após mudanças frequentes no trabalho, uma profissional passa a investir continuamente em cursos e desenvolvimento pessoal. Que capacidade está fortalecendo?",
    options: [
      "Resistência organizacional",
      "Adaptabilidade",
      "Poder de referência",
      "Liderança autocrática"
    ],
    answer: 1,
    explanation: "O aprendizado e o desenvolvimento contínuos são a atitude indicada para ampliar a adaptabilidade."
  },
  {
    id: "co-032",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Cultura de inovação aplicada",
    type: "aplicação",
    difficulty: "difícil",
    question: "Uma empresa quer evitar que o conhecimento fique isolado nos departamentos. Qual iniciativa está mais alinhada à cultura de inovação do PDF?",
    options: [
      "Manter treinamentos separados e sem contato entre áreas",
      "Valorizar apenas conhecimento técnico individual",
      "Promover transferência de conhecimento e aprendizagem conectada entre áreas",
      "Impedir a circulação de experiências para preservar rotinas"
    ],
    answer: 2,
    explanation: "A inovação é favorecida pela troca de conhecimento e por processos de aprendizagem conectados."
  },
  {
    id: "co-033",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Percepção seletiva aplicada",
    type: "aplicação",
    difficulty: "média",
    question: "Em uma reunião, um analista desconsidera dados contrários às suas referências culturais e retém apenas os que confirmam sua visão. Qual fenômeno explica o comportamento?",
    options: [
      "Retroação",
      "Escuta ativa",
      "Civilidade",
      "Percepção seletiva"
    ],
    answer: 3,
    explanation: "A seleção de informações conforme referências pessoais e culturais caracteriza percepção seletiva."
  },
  {
    id: "co-034",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Escuta ativa aplicada",
    type: "aplicação",
    difficulty: "fácil",
    question: "Durante uma conversa, uma gestora fala menos, mantém o foco no interlocutor e suspende julgamentos. Que prática está demonstrando?",
    options: [
      "Escuta ativa",
      "Filtro da mensagem",
      "Poder de recompensa",
      "Liderança burocrática"
    ],
    answer: 0,
    explanation: "Ouvir plenamente e sem julgamento é a prática central da escuta ativa."
  },
  {
    id: "co-035",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Retroação aplicada",
    type: "aplicação",
    difficulty: "média",
    question: "Após uma apresentação, a equipe informa ao emissor como a mensagem foi compreendida e que efeito causou. Qual elemento do processo comunicacional ocorreu?",
    options: [
      "Percepção seletiva",
      "Retroação ou feedback",
      "Autoridade carismática",
      "Poder coercitivo"
    ],
    answer: 1,
    explanation: "Retornar ao emissor o efeito da mensagem corresponde à retroação."
  },
  {
    id: "co-036",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Filtro da mensagem aplicado",
    type: "aplicação",
    difficulty: "difícil",
    question: "Ao repassar um relatório, uma funcionária altera parte do conteúdo, produzindo uma versão diferente da mensagem original. Como essa distorção é classificada?",
    options: [
      "Empatia",
      "Escuta ativa",
      "Filtro da mensagem",
      "Autoconhecimento"
    ],
    answer: 2,
    explanation: "A alteração intencional ou não do conteúdo constitui filtro da mensagem."
  },
  {
    id: "co-037",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Gestão emocional sob pressão",
    type: "aplicação",
    difficulty: "difícil",
    question: "Uma equipe enfrenta sobrecarga e prazos apertados. Qual resposta segue a gestão emocional indicada no material?",
    options: [
      "Ignorar a pressão e continuar sem reorganização",
      "Abandonar todas as tarefas imediatamente",
      "Reagir impulsivamente para acelerar o trabalho",
      "Reconhecer a pressão, planejar pausas e reorganizar prioridades"
    ],
    answer: 3,
    explanation: "Reconhecimento, autocuidado e reorganização das tarefas formam a resposta emocionalmente inteligente."
  },
  {
    id: "co-038",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Feedback como aprendizagem",
    type: "aplicação",
    difficulty: "média",
    question: "Uma pessoa recebe uma crítica fundamentada sobre seu desempenho. Qual atitude transforma o feedback em aprendizado?",
    options: [
      "Refletir sobre os pontos e avaliar como implementar melhorias",
      "Ignorar a crítica para preservar a motivação",
      "Evitar futuros feedbacks",
      "Alterar a mensagem antes que outros a conheçam"
    ],
    answer: 0,
    explanation: "A reflexão seguida de ajustes práticos converte o feedback crítico em aprendizagem."
  },
  {
    id: "co-039",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Uso do poder coercitivo",
    type: "aplicação",
    difficulty: "fácil",
    question: "Um funcionário cumpre uma ordem não por admiração, expertise ou cargo, mas por medo de sofrer uma sanção. Qual é a fonte dessa influência?",
    options: [
      "Poder de referência",
      "Poder coercitivo",
      "Poder especialista",
      "Poder de recompensa"
    ],
    answer: 1,
    explanation: "A ameaça de punição ou uso do medo corresponde ao poder coercitivo."
  },
  {
    id: "co-040",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Uso do poder de recompensa",
    type: "aplicação",
    difficulty: "média",
    question: "Uma líder oferece bônus e possibilidade de promoção para estimular resultados. Qual poder predomina?",
    options: [
      "Poder legítimo",
      "Poder coercitivo",
      "Poder de recompensa",
      "Autoridade tradicional"
    ],
    answer: 2,
    explanation: "Bônus, promoções e benefícios são instrumentos do poder de recompensa."
  },
  {
    id: "co-041",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Uso do poder legítimo",
    type: "aplicação",
    difficulty: "difícil",
    question: "Os subordinados atendem às orientações de um gerente principalmente pela posição que ele ocupa na hierarquia. Qual poder explica a influência?",
    options: [
      "Poder especialista",
      "Poder de referência",
      "Poder de recompensa",
      "Poder legítimo"
    ],
    answer: 3,
    explanation: "Quando a influência deriva do cargo formal, a base utilizada é o poder legítimo."
  },
  {
    id: "co-042",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Uso do poder especialista",
    type: "aplicação",
    difficulty: "média",
    question: "Sem cargo de chefia, uma profissional é consultada por todos devido ao seu domínio técnico. Qual base de poder ela possui?",
    options: [
      "Poder especialista",
      "Poder coercitivo",
      "Poder legítimo",
      "Autoridade tradicional"
    ],
    answer: 0,
    explanation: "O conhecimento técnico reconhecido pelos demais gera poder de especialista."
  },
  {
    id: "co-043",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Uso do poder de referência",
    type: "aplicação",
    difficulty: "difícil",
    question: "Uma pessoa sem posição formal influencia o grupo porque desperta admiração, identificação e confiança. Qual poder está presente?",
    options: [
      "Poder legítimo",
      "Poder de referência",
      "Poder coercitivo",
      "Poder de recompensa"
    ],
    answer: 1,
    explanation: "Admiração e identificação sustentam o poder de referência, mesmo sem cargo formal."
  },
  {
    id: "co-044",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Liderança democrática aplicada",
    type: "aplicação",
    difficulty: "média",
    question: "Antes de decidir, uma líder consulta a equipe e inclui os membros na discussão. Qual estilo está adotando?",
    options: [
      "Liberal",
      "Autocrático",
      "Democrático",
      "Burocrático"
    ],
    answer: 2,
    explanation: "Participação e consulta à equipe caracterizam a liderança democrática."
  },
  {
    id: "co-045",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Liderança autocrática aplicada",
    type: "aplicação",
    difficulty: "fácil",
    question: "Um líder define sozinho todas as decisões e não consulta o grupo. Qual estilo descreve sua atuação?",
    options: [
      "Democrático",
      "Liberal",
      "Carismático",
      "Autocrático"
    ],
    answer: 3,
    explanation: "Centralizar as decisões sem consulta é a característica da liderança autocrática."
  },
  {
    id: "co-046",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Liderança liberal aplicada",
    type: "aplicação",
    difficulty: "média",
    question: "Uma líder entrega totalmente as decisões ao grupo e quase não exerce controle. Qual estilo está aplicando?",
    options: [
      "Liberal ou laissez-faire",
      "Autocrático",
      "Burocrático",
      "Democrático"
    ],
    answer: 0,
    explanation: "Delegação total e ausência de controle direto definem a liderança liberal."
  },
  {
    id: "co-047",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Liderança burocrática aplicada",
    type: "aplicação",
    difficulty: "média",
    question: "Um gestor coloca manuais, regras rígidas e procedimentos acima de qualquer adaptação. Qual estilo predomina?",
    options: [
      "Carismático",
      "Burocrático",
      "Liberal",
      "Democrático"
    ],
    answer: 1,
    explanation: "A liderança burocrática enfatiza regras e procedimentos rígidos."
  },
  {
    id: "co-048",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Aplicação da tipologia de Weber",
    type: "aplicação",
    difficulty: "difícil",
    question: "Um relatório classificou obediência por tradição familiar como Legal-Racional e obediência às normas do cargo como Tradicional. Qual correção deve ser feita?",
    options: [
      "Manter a classificação, pois as duas autoridades são equivalentes",
      "Classificar as duas situações como autoridade Carismática",
      "Família corresponde à Tradicional; cargo e normas correspondem à Legal-Racional",
      "Família corresponde à Legal-Racional; cargo e normas correspondem à Carismática"
    ],
    answer: 2,
    explanation: "Herança e tradição caracterizam a autoridade Tradicional; normas formais e cargo, a Legal-Racional."
  },
  {
    id: "co-049",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Ética e civilidade aplicadas",
    type: "aplicação",
    difficulty: "difícil",
    question: "A área A divulga informações falsas; na área B, as pessoas mantêm autocontrole e calma diante de adversidades. Como as condutas devem ser classificadas?",
    options: [
      "Civilidade e poder de referência",
      "Percepção seletiva e autocracia",
      "Poder coercitivo e adaptabilidade",
      "Conduta antiética e civilidade"
    ],
    answer: 3,
    explanation: "Informações falsas são conduta antiética; calma e respeito às normas de convívio demonstram civilidade."
  },
  {
    id: "co-050",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Diversidade e sinergia aplicadas",
    type: "aplicação",
    difficulty: "média",
    question: "Uma empresa desenvolve lideranças para compreender a diversidade, e suas equipes compartilham missão, confiança e propósito. O que essas práticas favorecem?",
    options: [
      "Diversidade como valor e sinergia positiva",
      "Cultura homogênea e desconfiança generalizada",
      "Separação por gênero e liderança centralizada",
      "Baixo desempenho e ações postergadas"
    ],
    answer: 0,
    explanation: "Preparar líderes valoriza a diversidade; missão e confiança compartilhadas geram sinergia positiva."
  },
  {
    id: "co-051",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Autoconhecimento e autocontrole",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Um aluno afirmou que autoconhecimento e autocontrole são sinônimos. Qual distinção corrige esse erro?",
    options: [
      "Autoconhecimento reconhece as próprias emoções e seus efeitos; autocontrole gerencia impulsos e emoções destrutivas",
      "Autoconhecimento gerencia impulsos destrutivos; autocontrole reconhece as próprias emoções e seus efeitos",
      "Autoconhecimento busca benefícios externos; autocontrole depende da admiração dos outros",
      "Autoconhecimento filtra mensagens; autocontrole fornece uma resposta ao emissor"
    ],
    answer: 0,
    explanation: "Autoconhecimento é reconhecer as próprias emoções e seus efeitos; autocontrole é administrar impulsos e emoções destrutivas."
  },
  {
    id: "co-052",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Automotivação e poder de recompensa",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "fácil",
    question: "Persistir em uma atividade por motivos internos foi classificado como exercício do poder de recompensa. Qual correção está adequada?",
    options: [
      "Trata-se de poder legítimo, pois toda persistência depende de uma posição formal",
      "Trata-se de automotivação; o poder de recompensa utiliza benefícios ou prêmios externos",
      "Trata-se de poder coercitivo, pois a persistência nasce do medo de punição",
      "Trata-se de percepção seletiva, pois a pessoa escolhe quais emoções manter"
    ],
    answer: 1,
    explanation: "Automotivação sustenta a ação por razões internas, enquanto o poder de recompensa oferece benefícios ou prêmios."
  },
  {
    id: "co-053",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Empatia e percepção seletiva",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Uma pessoa procura compreender o outro sem julgá-lo; outra percebe somente informações compatíveis com suas referências pessoais. Quais conceitos descrevem, respectivamente, essas condutas?",
    options: [
      "Escuta ativa e filtro da mensagem",
      "Automotivação e civilidade",
      "Empatia e percepção seletiva",
      "Autocontrole e retroação"
    ],
    answer: 2,
    explanation: "Compreender o outro sem julgamento caracteriza empatia; filtrar a realidade por referências pessoais caracteriza percepção seletiva."
  },
  {
    id: "co-054",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Habilidades sociais e poder coercitivo",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "A capacidade de administrar relacionamentos e resolver conflitos foi confundida com poder coercitivo. Qual alternativa desfaz a confusão?",
    options: [
      "É poder legítimo, porque todo relacionamento depende de cargo formal",
      "É poder especialista, porque conflitos só podem ser resolvidos por conhecimento técnico",
      "É poder coercitivo, porque resolver conflitos exige ameaça e medo",
      "É habilidade social; o poder coercitivo se apoia em punição, ameaça ou medo"
    ],
    answer: 3,
    explanation: "Habilidades sociais envolvem relações, equipes e conflitos; coerção se baseia em punição, ameaça ou medo."
  },
  {
    id: "co-055",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Adaptabilidade e resistência à mudança",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "fácil",
    question: "Qual atitude deve ser rejeitada quando se entende adaptabilidade como aprendizagem contínua e desenvolvimento pessoal?",
    options: [
      "Resistir às mudanças e manter a rotina até que a adaptação seja inevitável",
      "Buscar aprendizagem contínua diante de novas situações",
      "Investir no próprio desenvolvimento pessoal",
      "Aceitar experiências novas como oportunidades de aprendizagem"
    ],
    answer: 0,
    explanation: "Adaptabilidade exige aprendizagem e desenvolvimento contínuos, não resistência às mudanças nem apego rígido à rotina."
  },
  {
    id: "co-056",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Cultura de inovação",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Por que manter os processos de aprendizagem isolados entre as áreas contraria uma cultura de inovação?",
    options: [
      "Porque elimina o poder de recompensa das lideranças",
      "Porque a inovação depende de transferência de conhecimento e aprendizagem conectada entre áreas",
      "Porque transforma toda liderança democrática em liderança liberal",
      "Porque impede que a percepção seletiva seja usada como método de comunicação"
    ],
    answer: 1,
    explanation: "A cultura de inovação associa transferência de conhecimento e aprendizagem conectada entre diferentes áreas."
  },
  {
    id: "co-057",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Filtro da mensagem e percepção seletiva",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Um funcionário omite parte de uma informação ao superior; outro nota apenas o que combina com suas referências pessoais. Quais barreiras aparecem, nessa ordem?",
    options: [
      "Escuta ativa e retroação",
      "Retroação e empatia",
      "Filtro da mensagem e percepção seletiva",
      "Autocontrole e civilidade"
    ],
    answer: 2,
    explanation: "A omissão distorce a mensagem e funciona como filtro; a seleção conforme referências pessoais é percepção seletiva."
  },
  {
    id: "co-058",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Escuta ativa e retroação",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "fácil",
    question: "Durante uma conversa, ouvir integralmente e depois informar ao emissor o efeito produzido são ações diferentes. Como elas devem ser nomeadas?",
    options: [
      "Escuta ativa altera a mensagem; feedback seleciona somente o que interessa ao receptor",
      "Ambos significam interpretar a fala conforme referências pessoais",
      "Feedback significa falar menos e ouvir integralmente, sem responder ao emissor",
      "Escuta ativa envolve ouvir com atenção e sem julgamento; feedback informa ao emissor o efeito da mensagem"
    ],
    answer: 3,
    explanation: "Escuta ativa concentra-se em ouvir plenamente; feedback é a resposta que retorna ao emissor sobre o efeito da mensagem."
  },
  {
    id: "co-059",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Pressão e autocuidado",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Por que ignorar a sobrecarga e continuar trabalhando sem pausas não representa uma boa gestão emocional da pressão?",
    options: [
      "Porque a orientação é reconhecer a pressão, planejar pausas de autocuidado e reorganizar prioridades",
      "Porque a pressão deve ser enfrentada com ameaças e punições",
      "Porque trabalhar sem pausas transforma a pressão em filtro da mensagem",
      "Porque somente a delegação total, sem controle, reduz a pressão"
    ],
    answer: 0,
    explanation: "O material recomenda reconhecer a pressão, cuidar de si com pausas e reorganizar as prioridades."
  },
  {
    id: "co-060",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Feedback crítico",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Um estudante afirma que o melhor modo de lidar com feedback crítico é ignorá-lo para preservar a motivação. Qual orientação corrige esse erro?",
    options: [
      "Evitar novos feedbacks para não aumentar a pressão",
      "Refletir sobre os pontos recebidos e avaliar como implementar melhorias",
      "Filtrar intencionalmente toda crítica antes que ela seja compreendida",
      "Buscar uma punição que obrigue a mudança de comportamento"
    ],
    answer: 1,
    explanation: "Diante de feedback crítico, a orientação é refletir sobre os pontos apresentados e implementar melhorias possíveis."
  },
  {
    id: "co-061",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Poder de referência e poder legítimo",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Uma líder ocupa cargo formal e também é admirada pela equipe. Qual evidência identifica especificamente o poder de referência, e não o legítimo?",
    options: [
      "A possibilidade de aplicar punições",
      "A posição ocupada na hierarquia",
      "A admiração e a identificação dos seguidores",
      "O domínio de conhecimento técnico"
    ],
    answer: 2,
    explanation: "O poder de referência nasce da admiração e identificação; o legítimo decorre da posição formal."
  },
  {
    id: "co-062",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Poder coercitivo e poder de recompensa",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "fácil",
    question: "Ao comparar duas formas de influenciar pessoas, qual alternativa não inverte coerção e recompensa?",
    options: [
      "Poder coercitivo oferece prêmios; poder de recompensa aplica ameaças",
      "Poder coercitivo e poder de recompensa dependem exclusivamente de cargo formal",
      "Poder coercitivo deriva de conhecimento técnico; poder de recompensa deriva de admiração",
      "Poder coercitivo usa punição ou medo; poder de recompensa oferece benefícios ou prêmios"
    ],
    answer: 3,
    explanation: "Coerção atua por punição, ameaça ou medo; recompensa atua pela concessão de benefícios ou prêmios."
  },
  {
    id: "co-063",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Poder especialista e poder legítimo",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Uma pessoa é consultada por seu domínio técnico, mas seu poder foi classificado como legítimo. Qual correção deve ser feita?",
    options: [
      "O domínio técnico caracteriza poder especialista; a posição formal caracteriza poder legítimo",
      "O domínio técnico caracteriza poder de recompensa; a posição formal caracteriza poder coercitivo",
      "A consulta caracteriza poder de referência; o cargo caracteriza poder especialista",
      "Não há diferença: poder especialista e legítimo são a mesma base de poder"
    ],
    answer: 0,
    explanation: "Conhecimento técnico sustenta o poder especialista; autoridade ligada ao cargo sustenta o poder legítimo."
  },
  {
    id: "co-064",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Liderança democrática e liberal",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Qual comparação evita confundir liderança democrática com liderança liberal?",
    options: [
      "A democrática delega tudo sem controle; a liberal consulta o grupo antes de decidir",
      "A democrática promove participação e consulta; a liberal concede delegação total sem controle",
      "Ambas se caracterizam pela decisão isolada do líder",
      "A democrática segue regras rígidas; a liberal se apoia em prêmios"
    ],
    answer: 1,
    explanation: "A democrática envolve participação e consulta; a liberal transfere amplamente as decisões, sem controle do líder."
  },
  {
    id: "co-065",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Liderança autocrática e burocrática",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Liderança autocrática e burocrática foram tratadas como equivalentes. Qual distinção apresentada no material corrige essa conclusão?",
    options: [
      "A autocrática inspira pela visão; a burocrática delega sem controle",
      "A autocrática consulta a equipe; a burocrática decorre de herança familiar",
      "A autocrática concentra a decisão no líder; a burocrática prioriza regras e procedimentos rígidos",
      "Ambas se definem pela participação coletiva nas decisões"
    ],
    answer: 2,
    explanation: "Na liderança autocrática, o líder decide sozinho; na burocrática, predominam regras e procedimentos rígidos."
  },
  {
    id: "co-066",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Participação e delegação",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Um grupo participa das decisões porque o líder o consulta. Um aluno chama esse estilo de liberal apenas por haver participação. Qual correção é adequada?",
    options: [
      "O estilo é burocrático, pois toda consulta depende de procedimento rígido",
      "O estilo é autocrático, pois a consulta mantém a decisão isolada",
      "O estilo é liberal, já que participação e delegação total sem controle são equivalentes",
      "A consulta e a participação indicam liderança democrática; a liberal envolve delegação total sem controle"
    ],
    answer: 3,
    explanation: "Participação e consulta caracterizam o estilo democrático; delegação total e ausência de controle caracterizam o liberal."
  },
  {
    id: "co-067",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Referência e autoridade carismática",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Por que o poder de referência de French e Raven não deve ser simplesmente igualado à autoridade carismática de Weber?",
    options: [
      "Referência é uma base de poder ligada à admiração e identificação; carismática é um tipo de autoridade reconhecida pelos seguidores",
      "Referência depende de cargo formal; carismática depende de punição",
      "Os dois conceitos são idênticos e pertencem à mesma classificação",
      "Referência oferece prêmios; carismática deriva exclusivamente de conhecimento técnico"
    ],
    answer: 0,
    explanation: "Embora ambos envolvam seguidores, referência é uma base de poder; carismática integra a tipologia de autoridade de Weber."
  },
  {
    id: "co-068",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Liderança burocrática e autoridade legal-racional",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Um aluno chamou de autoridade legal-racional tanto o estilo que segue regras rígidas quanto a legitimidade baseada em cargo e normas. Qual distinção corrige o erro?",
    options: [
      "Os dois casos descrevem autoridade tradicional, pois toda regra nasce do costume",
      "Regras rígidas e procedimentos caracterizam liderança burocrática; cargo e normas formais fundamentam autoridade legal-racional",
      "O primeiro caso é liderança liberal; o segundo é autoridade carismática",
      "O primeiro caso é poder de referência; o segundo é poder de especialista"
    ],
    answer: 1,
    explanation: "Liderança burocrática é um estilo orientado por regras e procedimentos; autoridade legal-racional legitima a obediência pelo cargo e pelas normas formais."
  },
  {
    id: "co-069",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Comportamento antiético",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Uma equipe concluiu que roubo, benefício indevido e informação falsa têm como principal efeito apenas aumentar a competição interna. O que o material indica?",
    options: [
      "Essas condutas melhoram o clima ao estimular resultados",
      "Essas condutas produzem sinergia positiva quando há controle formal",
      "Essas condutas destroem o espírito organizacional e prejudicam o clima",
      "Essas condutas favorecem a aprendizagem contínua entre as áreas"
    ],
    answer: 2,
    explanation: "Condutas antiéticas, como roubo e informação falsa, destroem o espírito organizacional e deterioram o clima."
  },
  {
    id: "co-070",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Civilidade e coerção",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Ameaçar colegas para manter a ordem foi chamado de civilidade. Qual alternativa corrige o erro?",
    options: [
      "A ameaça é civilidade sempre que impõe respeito às normas",
      "A ameaça é retroação porque informa o efeito de uma mensagem",
      "Civilidade significa evitar qualquer adversidade e não se posicionar",
      "Civilidade envolve respeito, autocontrole e calma; ameaça corresponde ao uso coercitivo do poder"
    ],
    answer: 3,
    explanation: "Civilidade se expressa por respeito, autocontrole e calma; ameaça é mecanismo do poder coercitivo."
  },
  {
    id: "co-071",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Diversidade como valor",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "fácil",
    question: "Qual política é incompatível com a diversidade tratada como valor organizacional?",
    options: [
      "Separar o trabalho por gênero e preservar uma cultura homogênea",
      "Desenvolver líderes capazes de compreender a diversidade",
      "Orientar a liderança sobre a importância da diversidade",
      "Reconhecer a diversidade na atuação das equipes"
    ],
    answer: 0,
    explanation: "Separação por gênero e defesa de homogeneidade contradizem a valorização da diversidade."
  },
  {
    id: "co-072",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Sinergia, confiança e conflito",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Um grupo afirma que a sinergia positiva dispensa confiança e exige eliminar todo conflito. Qual revisão está de acordo com o material?",
    options: [
      "A sinergia depende de liderança centralizada e desconfiança entre os membros",
      "A sinergia envolve missão compartilhada e confiança; conflitos não são sempre negativos e devem ser administrados",
      "A sinergia surge da separação das áreas e da ausência de propósito comum",
      "A sinergia exige cultura homogênea e decisões exclusivamente autocráticas"
    ],
    answer: 1,
    explanation: "Missão e confiança compartilhadas favorecem sinergia; conflitos podem existir, desde que sejam bem administrados."
  },
  {
    id: "co-073",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Equipes de alto desempenho",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Qual conjunto deve ser retirado de uma lista de características de equipes de alto desempenho?",
    options: [
      "Visão de futuro e capacidade de adaptação",
      "Aprendizagem contínua e flexibilidade",
      "Desconfiança generalizada e liderança centralizada",
      "Propósito compartilhado e aprendizagem contínua"
    ],
    answer: 2,
    explanation: "Equipes de alto desempenho cultivam confiança e liderança distribuída, não desconfiança generalizada nem centralização."
  },
  {
    id: "co-074",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Equipes de baixo desempenho",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Considere três sinais: I. clima apático; II. falta de iniciativa e lentidão; III. ações postergadas e erros constantes. Quais indicam baixo desempenho?",
    options: [
      "Apenas I",
      "Apenas II",
      "Apenas I e III",
      "I, II e III"
    ],
    answer: 3,
    explanation: "Os três sinais — apatia, falta de iniciativa e atrasos acompanhados de erros — caracterizam baixo desempenho."
  },
  {
    id: "co-075",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Comparação integrada de conceitos",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Qual linha reúne três associações corretas, sem trocar os conceitos estudados?",
    options: [
      "Autocontrole — gerir impulsos; poder especialista — conhecimento técnico; alto desempenho — adaptabilidade",
      "Autocontrole — obter prêmios; poder especialista — cargo formal; alto desempenho — desconfiança",
      "Autocontrole — filtrar mensagens; poder especialista — admiração; alto desempenho — centralização",
      "Autocontrole — delegar sem controle; poder especialista — ameaça; alto desempenho — apatia"
    ],
    answer: 0,
    explanation: "Autocontrole administra impulsos, poder especialista vem do conhecimento técnico e adaptabilidade integra o alto desempenho."
  },
  {
    id: "co-076",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Inteligência emocional em situação de prova",
    type: "simulado_prova",
    difficulty: "média",
    question: "Antes de apresentar um projeto, uma analista percebe sua ansiedade e os efeitos dela sobre a fala. Em seguida, controla o impulso de abandonar a reunião e mantém a calma. Quais componentes aparecem, respectivamente?",
    options: [
      "Autoconhecimento e autocontrole",
      "Empatia e automotivação",
      "Habilidades sociais e autoconhecimento",
      "Autocontrole e poder de referência"
    ],
    answer: 0,
    explanation: "Reconhecer a própria emoção é autoconhecimento; administrar o impulso e manter a calma é autocontrole."
  },
  {
    id: "co-077",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Empatia e habilidades sociais",
    type: "simulado_prova",
    difficulty: "média",
    question: "Uma coordenadora ouve sem julgamento a frustração de um colega e depois aproxima duas áreas para resolver um conflito. A sequência demonstra:",
    options: [
      "Autocontrole e percepção seletiva",
      "Empatia e habilidades sociais",
      "Automotivação e poder legítimo",
      "Autoconhecimento e filtro da mensagem"
    ],
    answer: 1,
    explanation: "Ouvir e compreender sem julgar demonstra empatia; administrar relações e conflitos mobiliza habilidades sociais."
  },
  {
    id: "co-078",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Automotivação e aprendizagem pelo feedback",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Mesmo sem reconhecimento imediato, um profissional continua uma tarefa por considerá-la importante. Ao receber uma crítica, analisa os pontos e muda sua execução. Qual interpretação está correta?",
    options: [
      "A persistência decorre de recompensa, e a mudança representa percepção seletiva",
      "A persistência decorre de coerção, e a mudança representa filtro da mensagem",
      "A persistência revela automotivação, e a análise da crítica transforma feedback em aprendizado",
      "A persistência revela poder legítimo, e a análise da crítica representa liderança liberal"
    ],
    answer: 2,
    explanation: "Razões internas sustentam a automotivação; refletir e implementar melhorias converte o feedback em aprendizado."
  },
  {
    id: "co-079",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Componentes da inteligência emocional",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Analise as afirmativas: I. Autoconhecimento permite reconhecer emoções próprias e seus efeitos. II. Autocontrole consiste em negar que emoções destrutivas existam. III. Automotivação depende de reconhecimento imediato. IV. Empatia envolve compreender o outro sem julgamento. Está correto o que se afirma em:",
    options: [
      "I e II, apenas",
      "II e III, apenas",
      "III e IV, apenas",
      "I e IV, apenas"
    ],
    answer: 3,
    explanation: "I e IV estão corretas; autocontrole gerencia emoções, e automotivação se apoia em razões internas."
  },
  {
    id: "co-080",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Cultura de inovação e aprendizagem",
    type: "simulado_prova",
    difficulty: "fácil",
    question: "Uma empresa conecta a aprendizagem de diferentes áreas, promove troca de conhecimento entre as pessoas e desenvolve inteligência técnica e emocional. Que resultado organizacional essa combinação favorece?",
    options: [
      "Uma cultura de inovação",
      "Uma liderança autocrática",
      "Uma cultura homogênea",
      "Um clima de baixo desempenho"
    ],
    answer: 0,
    explanation: "Conhecimento compartilhado, aprendizagem conectada e desenvolvimento técnico e emocional sustentam a cultura de inovação."
  },
  {
    id: "co-081",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Adaptabilidade organizacional",
    type: "simulado_prova",
    difficulty: "média",
    question: "Uma organização mantém rotinas apesar das mudanças, evita experiências novas e separa os processos de aprendizagem por departamento. Qual proposta responde melhor aos três problemas?",
    options: [
      "Reforçar as rotinas e limitar o contato entre as áreas",
      "Investir em aprendizagem contínua, desenvolvimento pessoal e conexão do conhecimento entre áreas",
      "Centralizar todas as decisões e substituir aprendizagem por recompensas",
      "Estimular percepção seletiva para preservar a estabilidade"
    ],
    answer: 1,
    explanation: "Adaptabilidade requer aprendizagem e desenvolvimento contínuos; inovação também exige conhecimento conectado entre áreas."
  },
  {
    id: "co-082",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Barreiras na comunicação",
    type: "simulado_prova",
    difficulty: "média",
    question: "Ao avaliar um relatório, um conselheiro considera apenas dados compatíveis com suas referências culturais. Antes disso, o autor havia omitido intencionalmente resultados desfavoráveis. Os dois fenômenos são, respectivamente:",
    options: [
      "Retroação e escuta ativa",
      "Empatia e autocontrole",
      "Percepção seletiva e filtro da mensagem",
      "Filtro da mensagem e percepção seletiva"
    ],
    answer: 2,
    explanation: "O conselheiro filtra pela própria referência, enquanto o autor distorce intencionalmente o conteúdo da mensagem."
  },
  {
    id: "co-083",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Escuta e retorno da comunicação",
    type: "simulado_prova",
    difficulty: "média",
    question: "Em uma avaliação, a gestora primeiro ouve o funcionário plenamente, com foco e sem julgamento. Depois, comunica como a mensagem dele foi compreendida e que efeito causou. Quais práticas completam esse processo?",
    options: [
      "Percepção seletiva e filtro da mensagem",
      "Empatia e poder de recompensa",
      "Autoconhecimento e automotivação",
      "Escuta ativa e retroação"
    ],
    answer: 3,
    explanation: "Ouvir plenamente caracteriza escuta ativa; retornar o efeito da mensagem ao emissor caracteriza retroação."
  },
  {
    id: "co-084",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Gestão emocional sob pressão",
    type: "simulado_prova",
    difficulty: "fácil",
    question: "Em uma semana crítica, a pressão cresce e várias entregas disputam atenção. O que a equipe deveria fazer segundo o material?",
    options: [
      "Reconhecer a pressão, planejar pausas de autocuidado e reorganizar tarefas prioritárias",
      "Ignorar a pressão, cancelar as pausas e manter todas as tarefas com a mesma prioridade",
      "Evitar qualquer feedback e aguardar que a sobrecarga desapareça",
      "Transferir todas as decisões ao grupo e abandonar o acompanhamento"
    ],
    answer: 0,
    explanation: "A resposta indicada combina reconhecimento da pressão, autocuidado e reorganização das prioridades."
  },
  {
    id: "co-085",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Motivação e feedback crítico",
    type: "simulado_prova",
    difficulty: "média",
    question: "Uma funcionária perdeu a motivação para uma tarefa e recebeu feedback crítico sobre seu desempenho. Qual sequência de ações é a mais adequada?",
    options: [
      "Buscar apenas uma recompensa externa e ignorar a crítica",
      "Reavaliar a importância e os motivos da tarefa, refletir sobre o feedback e implementar melhorias",
      "Resistir à mudança e filtrar os pontos desfavoráveis da crítica",
      "Solicitar uma ameaça formal e manter a execução sem alterações"
    ],
    answer: 1,
    explanation: "A queda de motivação pede revisão dos motivos internos; o feedback crítico deve orientar reflexão e melhorias."
  },
  {
    id: "co-086",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Bases de poder de French e Raven",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Considere: I. Ameaçar com demissão mobiliza poder coercitivo. II. Oferecer bônus mobiliza poder de recompensa. III. Dar ordens com base no cargo mobiliza poder legítimo. IV. Ser consultado por conhecimento técnico mobiliza poder de referência. Está correto o que se afirma em:",
    options: [
      "I e IV, apenas",
      "II e III, apenas",
      "I, II e III, apenas",
      "I, II, III e IV"
    ],
    answer: 2,
    explanation: "I, II e III estão corretas; conhecimento técnico caracteriza poder especialista, não poder de referência."
  },
  {
    id: "co-087",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Fontes simultâneas de poder",
    type: "simulado_prova",
    difficulty: "média",
    question: "Em uma empresa, o chefe é obedecido pela posição hierárquica, uma engenheira é consultada por sua expertise e um colega influencia pela admiração que desperta. As bases de poder são, nessa ordem:",
    options: [
      "Coercitivo, recompensa e legítimo",
      "Especialista, legítimo e coercitivo",
      "Referência, coercitivo e recompensa",
      "Legítimo, especialista e referência"
    ],
    answer: 3,
    explanation: "Cargo formal gera poder legítimo, expertise gera poder especialista e admiração gera poder de referência."
  },
  {
    id: "co-088",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Decisão participativa",
    type: "simulado_prova",
    difficulty: "fácil",
    question: "Durante a definição de metas, a líder ouve os integrantes e inclui a equipe na decisão. Qual estilo de liderança está sendo exercido?",
    options: [
      "Democrático",
      "Autocrático",
      "Liberal",
      "Burocrático"
    ],
    answer: 0,
    explanation: "Consulta e participação da equipe no processo decisório caracterizam a liderança democrática."
  },
  {
    id: "co-089",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Estilos de liderança em sequência",
    type: "simulado_prova",
    difficulty: "média",
    question: "Três gestores agem assim: o primeiro segue rigidamente manuais; o segundo decide sozinho; o terceiro delega tudo e não controla o grupo. Quais estilos aparecem, respectivamente?",
    options: [
      "Carismático, democrático e burocrático",
      "Burocrático, autocrático e liberal",
      "Autocrático, liberal e democrático",
      "Democrático, burocrático e carismático"
    ],
    answer: 1,
    explanation: "Regras rígidas indicam burocracia; decisão isolada, autocracia; delegação total sem controle, liderança liberal."
  },
  {
    id: "co-090",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Liderança carismática e poder de referência",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Um dirigente apresenta uma visão inspiradora e conquista seguidores pela admiração e identificação, não pelo cargo ou por prêmios. Considerando as duas classificações do material, sua atuação combina:",
    options: [
      "Liderança burocrática e poder legítimo",
      "Liderança autocrática e poder coercitivo",
      "Liderança carismática e poder de referência",
      "Liderança liberal e poder de recompensa"
    ],
    answer: 2,
    explanation: "Inspiração por carisma e visão indica liderança carismática; admiração e identificação sustentam o poder de referência."
  },
  {
    id: "co-091",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Tipologia de autoridade de Weber",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Em três organizações, a obediência decorre, respectivamente, da tradição familiar, de normas ligadas ao cargo e do reconhecimento pessoal de um líder pelos seguidores. Segundo Weber, a sequência é:",
    options: [
      "Legal-racional, carismática e tradicional",
      "Carismática, tradicional e legal-racional",
      "Tradicional, carismática e legal-racional",
      "Tradicional, legal-racional e carismática"
    ],
    answer: 3,
    explanation: "Família e herança remetem à autoridade tradicional; cargo e normas, à legal-racional; reconhecimento, à carismática."
  },
  {
    id: "co-092",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Retroação, filtro e escuta ativa",
    type: "simulado_prova",
    difficulty: "média",
    question: "Analise as afirmações: I. A retroação informa ao emissor o efeito da mensagem. II. O filtro pode distorcer a mensagem de forma intencional ou não. III. A escuta ativa seleciona apenas o que confirma referências pessoais. Quais estão corretas?",
    options: [
      "Apenas I e II",
      "Apenas I e III",
      "Apenas II e III",
      "I, II e III"
    ],
    answer: 0,
    explanation: "I e II estão corretas. A afirmação III descreve percepção seletiva; escuta ativa exige atenção plena e ausência de julgamento precipitado."
  },
  {
    id: "co-093",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Efeitos da ética e da civilidade",
    type: "simulado_prova",
    difficulty: "média",
    question: "Após casos de furto e vantagens indevidas, a direção afirma que o único efeito será maior competição. Ao mesmo tempo, trata o autocontrole em situações adversas como irrelevante. Qual parecer está alinhado ao PDF?",
    options: [
      "A direção está certa nos dois pontos",
      "A conduta antiética destrói o espírito organizacional, enquanto a civilidade favorece o clima e as relações",
      "A conduta antiética gera sinergia, enquanto a civilidade reduz a adaptabilidade",
      "Furto corresponde a poder de recompensa, enquanto autocontrole corresponde a autoridade tradicional"
    ],
    answer: 1,
    explanation: "Condutas antiéticas prejudicam o espírito e o clima; a civilidade, com autocontrole e calma, melhora as relações."
  },
  {
    id: "co-094",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Diversidade organizacional",
    type: "simulado_prova",
    difficulty: "fácil",
    question: "Uma organização deseja tratar a diversidade como valor. Qual medida deve integrar seu plano?",
    options: [
      "Separar as equipes por gênero",
      "Preservar uma cultura homogênea",
      "Orientar e desenvolver lideranças para compreender a importância da diversidade",
      "Centralizar decisões para eliminar diferenças"
    ],
    answer: 2,
    explanation: "Valorizar a diversidade exige preparar as lideranças para compreender sua importância."
  },
  {
    id: "co-095",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Sinergia e administração de conflitos",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Uma equipe compartilha uma missão, mas enfrenta divergências durante o projeto. Qual decisão preserva a possibilidade de sinergia positiva?",
    options: [
      "Eliminar a missão comum e dividir os integrantes",
      "Estimular desconfiança para reduzir a dependência entre membros",
      "Considerar todo conflito necessariamente negativo e impedir discussões",
      "Fortalecer a confiança e administrar os conflitos mantendo propósito e unidade"
    ],
    answer: 3,
    explanation: "Sinergia requer missão e confiança compartilhadas; conflitos não são sempre negativos, mas precisam ser administrados."
  },
  {
    id: "co-096",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Projeto de equipe de alta performance",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Uma empresa quer formar uma equipe de alta performance. Qual desenho reúne apenas características coerentes com o material?",
    options: [
      "Visão e propósito, capacidade de adaptação, flexibilidade, aprendizagem contínua e liderança distribuída",
      "Desconfiança generalizada, liderança centralizada e resistência à mudança",
      "Clima apático, decisões postergadas e controle por ameaças",
      "Cultura homogênea, aprendizagem isolada e ausência de propósito"
    ],
    answer: 0,
    explanation: "Visão, adaptação, flexibilidade, aprendizagem contínua e liderança distribuída caracterizam alta performance."
  },
  {
    id: "co-097",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Diagnóstico comparativo de equipes",
    type: "simulado_prova",
    difficulty: "fácil",
    question: "A equipe Alfa tem visão, adapta-se e aprende continuamente. A equipe Beta apresenta apatia, pouca iniciativa, atrasos e erros constantes. Qual diagnóstico é adequado?",
    options: [
      "Alfa e Beta apresentam alta performance",
      "Alfa apresenta alta performance, e Beta apresenta baixo desempenho",
      "Alfa apresenta baixo desempenho, e Beta apresenta sinergia positiva",
      "As duas equipes apresentam apenas estilos diferentes de liderança"
    ],
    answer: 1,
    explanation: "Visão, adaptação e aprendizagem indicam alta performance; apatia, atrasos e erros indicam baixo desempenho."
  },
  {
    id: "co-098",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Afirmativas sobre equipes",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Julgue as afirmativas: I. Todo conflito é necessariamente negativo. II. Missão compartilhada favorece sinergia positiva. III. Desconfiança generalizada caracteriza alta performance. IV. Aprendizagem contínua integra a alta performance. A sequência correta é:",
    options: [
      "V, V, F, F",
      "F, F, V, V",
      "F, V, F, V",
      "V, F, V, F"
    ],
    answer: 2,
    explanation: "I e III são falsas; missão compartilhada e aprendizagem contínua favorecem equipes eficazes."
  },
  {
    id: "co-099",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Comunicação, poder e autoridade",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Analise: I. Percepção seletiva é sempre manipulação intencional do emissor. II. Feedback informa ao emissor o efeito da mensagem. III. Poder legítimo deriva de expertise técnica. IV. Autoridade legal-racional se apoia em cargo e normas formais. Está correto o que se afirma em:",
    options: [
      "I e III, apenas",
      "I, II e IV, apenas",
      "II e III, apenas",
      "II e IV, apenas"
    ],
    answer: 3,
    explanation: "II e IV estão corretas; percepção seletiva não é filtro intencional do emissor, e expertise sustenta poder especialista."
  },
  {
    id: "co-100",
    subject: "Comportamento Organizacional",
    biome: "Vale das Equipes",
    topic: "Caso integrado de comportamento organizacional",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Uma empresa conecta a aprendizagem entre áreas e compartilha conhecimento; a líder consulta a equipe; sob pressão, o grupo reorganiza prioridades e preserva pausas; os membros mantêm missão e confiança comuns. A análise correta é:",
    options: [
      "Há cultura de inovação, liderança democrática, gestão emocional da pressão e sinergia positiva",
      "Há percepção seletiva, liderança liberal, poder coercitivo e baixo desempenho",
      "Há cultura homogênea, liderança autocrática, filtro da mensagem e desconfiança",
      "Há poder de recompensa, liderança burocrática, conduta antiética e apatia"
    ],
    answer: 0,
    explanation: "As práticas correspondem, respectivamente, a inovação, participação democrática, gestão da pressão e sinergia."
  },
  {
    id: "eu-001",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Eficácia na ISO 9241-11",
    type: "conceitual",
    difficulty: "fácil",
    question: "Ao avaliar a eficácia de uma interface, qual pergunta deve orientar a análise antes de considerar tempo, esforço ou opinião do usuário?",
    options: [
      "O usuário consegue atingir o objetivo e concluir a tarefa?",
      "Quantos cliques e quanto tempo a tarefa exige?",
      "O usuário ficou satisfeito com a experiência?",
      "A interface utiliza linguagem familiar?"
    ],
    answer: 0,
    explanation: "Eficácia mede se o usuário consegue atingir o objetivo e completar a tarefa."
  },
  {
    id: "eu-002",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Eficiência na ISO 9241-11",
    type: "conceitual",
    difficulty: "fácil",
    question: "Dois usuários concluem corretamente a mesma tarefa, mas um deles precisa de menos tempo e menos cliques. Qual componente da usabilidade distingue os desempenhos?",
    options: [
      "Eficácia",
      "Eficiência",
      "Satisfação",
      "Compatibilidade com o mundo real"
    ],
    answer: 1,
    explanation: "Eficiência considera rapidez, esforço e recursos necessários para concluir a tarefa."
  },
  {
    id: "eu-003",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Satisfação na ISO 9241-11",
    type: "conceitual",
    difficulty: "fácil",
    question: "Qual componente da usabilidade é investigado por questionários sobre a experiência e por medidas como NPS?",
    options: [
      "Eficácia",
      "Eficiência",
      "Satisfação",
      "Prevenção de erros"
    ],
    answer: 2,
    explanation: "Questionários e NPS ajudam a verificar se o usuário ficou satisfeito com a experiência."
  },
  {
    id: "eu-004",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Definição integrada de usabilidade",
    type: "conceitual",
    difficulty: "difícil",
    question: "Por que uma taxa elevada de conclusão de tarefas, isoladamente, não basta para afirmar que um produto é usável segundo a ISO 9241-11?",
    options: [
      "Porque usabilidade depende exclusivamente da quantidade de recursos visuais",
      "Porque a ISO considera somente a satisfação declarada pelos usuários",
      "Porque concluir tarefas só é relevante quando não existe contexto específico",
      "Porque usabilidade combina eficácia, eficiência e satisfação para usuários, objetivos e contexto específicos"
    ],
    answer: 3,
    explanation: "A conclusão indica eficácia, mas a definição também exige eficiência, satisfação e consideração do contexto de uso."
  },
  {
    id: "eu-005",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Visibilidade do estado do sistema",
    type: "conceitual",
    difficulty: "fácil",
    question: "Qual princípio fundamenta a apresentação contínua de informações sobre carregamento, progresso e conclusão de uma operação?",
    options: [
      "Manter o usuário informado sobre o estado do sistema",
      "Substituir opções visíveis por comandos memorizados",
      "Exibir toda informação disponível na mesma tela",
      "Reservar o retorno do sistema apenas para situações de erro"
    ],
    answer: 0,
    explanation: "A visibilidade do estado exige que o sistema informe ao usuário o que está acontecendo."
  },
  {
    id: "eu-006",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Compatibilidade com o mundo real",
    type: "conceitual",
    difficulty: "fácil",
    question: "O que caracteriza a compatibilidade entre o sistema e o mundo real nas heurísticas de Nielsen?",
    options: [
      "Priorizar códigos internos para representar cada função",
      "Empregar linguagem e conceitos familiares ao usuário, evitando jargão técnico desnecessário",
      "Oferecer atalhos apenas para especialistas em programação",
      "Ocultar ações até que o usuário consulte a documentação"
    ],
    answer: 1,
    explanation: "A interface deve falar a linguagem do usuário e usar conceitos familiares ao seu contexto."
  },
  {
    id: "eu-007",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Controle e liberdade do usuário",
    type: "conceitual",
    difficulty: "fácil",
    question: "Desfazer, refazer e saídas de emergência existem para atender a qual necessidade do usuário?",
    options: [
      "Impedir que uma ação iniciada seja cancelada",
      "Exigir confirmação para qualquer navegação simples",
      "Oferecer saídas claras e recursos como desfazer e refazer",
      "Manter o usuário em um fluxo fixo até a última etapa"
    ],
    answer: 2,
    explanation: "Saídas de emergência, desfazer e refazer permitem que o usuário recupere o controle das ações."
  },
  {
    id: "eu-008",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Consistência e padrões",
    type: "conceitual",
    difficulty: "fácil",
    question: "Qual formulação expressa corretamente a finalidade da consistência e dos padrões em uma aplicação?",
    options: [
      "Dar o mesmo destaque visual a todos os elementos da tela",
      "Variar o significado das ações para estimular aprendizagem",
      "Permitir que cada tela defina convenções independentes",
      "Fazer com que palavras, situações e ações semelhantes mantenham significados coerentes"
    ],
    answer: 3,
    explanation: "Consistência evita que elementos ou ações semelhantes mudem de significado ao longo da aplicação."
  },
  {
    id: "eu-009",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Prevenção e correção de erros",
    type: "conceitual",
    difficulty: "difícil",
    question: "Qual distinção entre prevenção de erros e ajuda para reconhecer e corrigir erros está correta?",
    options: [
      "A prevenção busca evitar o problema antes que ocorra; a ajuda para correção atua com mensagens claras depois da falha",
      "A prevenção explica erros já ocorridos; a ajuda para correção bloqueia antecipadamente qualquer ação",
      "As duas heurísticas tratam apenas da documentação externa ao sistema",
      "As duas heurísticas exigem a apresentação de códigos técnicos detalhados"
    ],
    answer: 0,
    explanation: "Prevenção reduz a ocorrência do erro; mensagens claras ajudam o usuário a entendê-lo e corrigi-lo."
  },
  {
    id: "eu-010",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Reconhecimento em vez de memorização",
    type: "conceitual",
    difficulty: "fácil",
    question: "Por que manter opções e comandos importantes visíveis favorece o reconhecimento em vez da memorização?",
    options: [
      "Porque aumenta a quantidade de informações irrelevantes",
      "Porque reduz a carga de memória exigida para realizar a tarefa",
      "Porque elimina a necessidade de consistência entre telas",
      "Porque transforma usuários iniciantes em especialistas"
    ],
    answer: 1,
    explanation: "Opções visíveis permitem reconhecer ações possíveis sem precisar recordar comandos."
  },
  {
    id: "eu-011",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Flexibilidade e eficiência de uso",
    type: "conceitual",
    difficulty: "fácil",
    question: "Qual recurso exemplifica flexibilidade e eficiência de uso para usuários experientes?",
    options: [
      "Mensagens de erro com códigos internos",
      "Telas com todas as funções igualmente destacadas",
      "Atalhos que aceleram ações frequentes",
      "Bloqueio de ações que podem ser desfeitas"
    ],
    answer: 2,
    explanation: "Aceleradores e atalhos tornam o uso mais eficiente para usuários experientes."
  },
  {
    id: "eu-012",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Estética e design minimalista",
    type: "conceitual",
    difficulty: "fácil",
    question: "O que a heurística de estética e design minimalista recomenda para o conteúdo de uma interface?",
    options: [
      "Adicionar elementos decorativos a todas as áreas vazias",
      "Apresentar todas as informações com o mesmo peso visual",
      "Reunir o máximo de funções possível na tela principal",
      "Remover informações irrelevantes e manter o que apoia a tarefa"
    ],
    answer: 3,
    explanation: "O design minimalista evita conteúdo irrelevante e preserva o foco no que é necessário."
  },
  {
    id: "eu-013",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Mensagens para recuperação de erros",
    type: "conceitual",
    difficulty: "fácil",
    question: "Qual propriedade torna uma mensagem compatível com a heurística de ajuda para reconhecer e corrigir erros?",
    options: [
      "Explicar o problema em linguagem simples e orientar sua correção",
      "Exibir somente o identificador técnico da falha",
      "Ocultar a causa para impedir novas tentativas",
      "Redirecionar o usuário sem informar o que ocorreu"
    ],
    answer: 0,
    explanation: "Mensagens claras e simples ajudam o usuário a compreender o erro e buscar uma solução."
  },
  {
    id: "eu-014",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Ajuda e documentação",
    type: "conceitual",
    difficulty: "fácil",
    question: "Mesmo em um sistema simples, qual característica mantém a ajuda e a documentação alinhadas à heurística de Nielsen?",
    options: [
      "Ser extensa e organizada pela estrutura interna do software",
      "Ser fácil de encontrar e concentrada na tarefa que o usuário deseja realizar",
      "Usar terminologia técnica para cobrir todos os detalhes de implementação",
      "Substituir opções visíveis por instruções que precisam ser memorizadas"
    ],
    answer: 1,
    explanation: "A ajuda deve ser acessível, objetiva e orientada às tarefas do usuário."
  },
  {
    id: "eu-015",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "IHC e Engenharia de Software",
    type: "conceitual",
    difficulty: "difícil",
    question: "Uma equipe separou o estudo dos algoritmos e estruturas internas do estudo da interação na fronteira do produto. Como essas duas frentes se relacionam?",
    options: [
      "Engenharia de Software estuda somente usuários; IHC estuda apenas algoritmos",
      "As duas áreas se limitam ao funcionamento interno do código",
      "Engenharia de Software enfatiza o interior do sistema; IHC enfatiza suas fronteiras, interação e experiência",
      "IHC trata apenas de hardware; Engenharia de Software trata apenas de acessibilidade"
    ],
    answer: 2,
    explanation: "A Engenharia de Software enfatiza estruturas internas; a IHC observa a interação nas fronteiras do sistema."
  },
  {
    id: "eu-016",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Ergonomia em IHC",
    type: "conceitual",
    difficulty: "fácil",
    question: "Por que ergonomia em IHC não deve ser reduzida a cadeiras, pausas ou atividades físicas?",
    options: [
      "Porque ergonomia em IHC trata somente de velocidade de processamento",
      "Porque seu foco exclusivo são normas obrigatórias da Web",
      "Porque ela se limita à escolha de tecnologias assistivas",
      "Porque, no material, ela estuda elementos da interação e orienta boas práticas de design de interface"
    ],
    answer: 3,
    explanation: "No contexto de IHC, ergonomia está ligada à interação com o sistema e às boas práticas de interface."
  },
  {
    id: "eu-017",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Conceito de brainstorming",
    type: "conceitual",
    difficulty: "fácil",
    question: "Qual regra define a etapa de geração de ideias no brainstorming apresentado no material?",
    options: [
      "Aceitar as ideias sem crítica ou julgamento para estimular quantidade e criatividade",
      "Selecionar imediatamente apenas as sugestões de menor custo",
      "Permitir contribuições somente do coordenador da reunião",
      "Definir metas antes que qualquer ideia seja expressa"
    ],
    answer: 0,
    explanation: "Na geração, qualquer ideia é válida e não deve ser criticada ou julgada."
  },
  {
    id: "eu-018",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Etapas do brainstorming",
    type: "conceitual",
    difficulty: "média",
    question: "Como a avaliação das ideias se relaciona com a fase criativa do brainstorming?",
    options: [
      "A avaliação deve interromper a geração sempre que surgir uma proposta arriscada",
      "As ideias são geradas sem julgamento e avaliadas ou filtradas depois",
      "Somente ideias já aprovadas podem ser apresentadas ao grupo",
      "Geração e avaliação são a mesma atividade e ocorrem sem separação"
    ],
    answer: 1,
    explanation: "O brainstorming separa a geração livre da avaliação e filtragem posteriores."
  },
  {
    id: "eu-019",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Prototipação de baixa fidelidade",
    type: "conceitual",
    difficulty: "média",
    question: "Um modelo feito rapidamente com papel e caneta, sem uso de software, deve ser classificado de que modo e por quê?",
    options: [
      "Software próximo do produto final e medição de desempenho técnico",
      "Interface completa e validação de todos os requisitos internos",
      "Esboços rápidos em papel que facilitam colaboração e feedback ágil",
      "Produto implantado que elimina a necessidade de testes posteriores"
    ],
    answer: 2,
    explanation: "Baixa fidelidade usa papel e esboços rápidos para favorecer colaboração e retorno rápido."
  },
  {
    id: "eu-020",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Prototipação de alta fidelidade",
    type: "conceitual",
    difficulty: "média",
    question: "O que diferencia conceitualmente um protótipo de alta fidelidade de um esboço em papel?",
    options: [
      "Ele não utiliza software nem permite interação",
      "Ele serve apenas para produzir o maior número possível de ideias",
      "Ele prioriza colaboração rápida e evita semelhança com o produto final",
      "Ele é interativo, criado em software e próximo do produto final, permitindo testes mais realistas"
    ],
    answer: 3,
    explanation: "Alta fidelidade se aproxima do produto final e permite experiências e testes mais realistas."
  },
  {
    id: "eu-021",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Objetos de interação",
    type: "conceitual",
    difficulty: "fácil",
    question: "Qual critério separa objetos de interação de textos estáticos e janelas na classificação do PDF?",
    options: [
      "Objetos de interação são controles manipulados diretamente para acessar conteúdo ou executar tarefas",
      "Objetos de interação são todos os elementos visuais presentes em uma janela",
      "Textos estáticos são objetos de interação porque sempre recebem comandos",
      "Janelas são objetos de interação apenas por funcionarem como contêineres"
    ],
    answer: 0,
    explanation: "Botões, caixas de mensagem, combo boxes e barras de ferramentas permitem interação direta; textos e contêineres não."
  },
  {
    id: "eu-022",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Ensaio de interação",
    type: "conceitual",
    difficulty: "fácil",
    question: "Qual elemento é indispensável para caracterizar um ensaio de interação como técnica de avaliação de usabilidade?",
    options: [
      "A análise exclusiva do código por desenvolvedores",
      "Usuários reais executando tarefas enquanto seu comportamento é observado",
      "A avaliação de ideias sem críticas durante uma reunião",
      "A substituição de tarefas por questionários sobre regras de programação"
    ],
    answer: 1,
    explanation: "No ensaio, usuários reais realizam tarefas e são observados para revelar problemas de uso."
  },
  {
    id: "eu-023",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "W3C, WAI, WCAG e ATAG",
    type: "conceitual",
    difficulty: "difícil",
    question: "Qual alternativa organiza corretamente as funções das entidades e diretrizes de acessibilidade citadas no PDF?",
    options: [
      "W3C é uma diretriz; WAI fiscaliza punições; WCAG trata de ferramentas de autoria; ATAG é uma tecnologia assistiva",
      "W3C é um leitor de tela; WAI define ergonomia física; WCAG trata de joysticks; ATAG mede eficiência",
      "W3C define padrões e recomendações; WAI é sua iniciativa de acessibilidade; WCAG orienta conteúdo Web; ATAG orienta ferramentas de autoria",
      "W3C e WAI são normas obrigatórias; WCAG e ATAG são estilos de prototipação"
    ],
    answer: 2,
    explanation: "O W3C oferece recomendações, a WAI promove acessibilidade e WCAG e ATAG tratam de conteúdo e autoria, respectivamente."
  },
  {
    id: "eu-024",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Tecnologias assistivas",
    type: "conceitual",
    difficulty: "média",
    question: "Leitores de tela, joysticks e ampliadores atendem necessidades distintas. Em que ordem suas funções aparecem corretamente?",
    options: [
      "Leitor de tela amplia imagens para baixa visão; joystick converte texto em voz",
      "Ampliador controla o cursor para deficiência motora; leitor de tela corrige barreiras urbanísticas",
      "Joystick amplia textos para deficiência visual; ampliador converte conteúdo em áudio",
      "Leitor de tela converte texto em voz; joystick controla o cursor; ampliador aumenta textos e imagens"
    ],
    answer: 3,
    explanation: "Cada recurso atende uma necessidade distinta: voz, controle do cursor ou ampliação visual."
  },
  {
    id: "eu-025",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Barreiras de acessibilidade",
    type: "conceitual",
    difficulty: "difícil",
    question: "Qual conjunto relaciona corretamente cada tipo de barreira ao exemplo correspondente?",
    options: [
      "Urbanística - obstáculos nas ruas; tecnológica - site inacessível; atitudinal - discriminação; mental ou cognitiva - dificuldade de compreender conteúdo",
      "Urbanística - preconceito; tecnológica - buracos nas ruas; atitudinal - site sem leitor de tela; mental ou cognitiva - falta de atalhos",
      "Urbanística - conteúdo complexo; tecnológica - exclusão social; atitudinal - obstáculos nas calçadas; mental ou cognitiva - site inacessível",
      "Urbanística - ausência de documentação; tecnológica - linguagem familiar; atitudinal - baixa visão; mental ou cognitiva - uso de joystick"
    ],
    answer: 0,
    explanation: "O PDF associa barreiras urbanísticas ao espaço físico, tecnológicas ao acesso digital, atitudinais ao preconceito e cognitivas à compreensão."
  },
  {
    id: "eu-026",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Planejamento de métricas de usabilidade",
    type: "aplicação",
    difficulty: "média",
    question: "Uma equipe precisa avaliar eficácia, eficiência e satisfação de um novo sistema. Qual plano produz evidências para os três componentes?",
    options: [
      "Registrar conclusão das tarefas, medir tempo ou cliques e aplicar um questionário de satisfação",
      "Contar apenas quantas telas o sistema possui",
      "Medir somente o tempo de carregamento do servidor",
      "Perguntar aos desenvolvedores se a interface parece simples"
    ],
    answer: 0,
    explanation: "Conclusão mede eficácia, tempo ou esforço mede eficiência e questionários avaliam satisfação."
  },
  {
    id: "eu-027",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Contexto específico de uso",
    type: "aplicação",
    difficulty: "difícil",
    question: "Um painel funciona bem com especialistas, mas iniciantes não conseguem cumprir as mesmas tarefas. Antes de declarar o produto universalmente usável, o que deve ser revisto?",
    options: [
      "Somente a linguagem de programação usada no painel",
      "Os usuários, objetivos e contexto específicos considerados na avaliação",
      "A quantidade de documentos produzidos pela equipe",
      "A existência de atalhos, independentemente do público"
    ],
    answer: 1,
    explanation: "A ISO 9241-11 relaciona usabilidade a usuários, objetivos e contexto específicos de uso."
  },
  {
    id: "eu-028",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Aplicação da visibilidade do sistema",
    type: "aplicação",
    difficulty: "fácil",
    question: "Durante o processamento de um pagamento, a tela permanece inalterada e o cliente não sabe se deve aguardar ou tentar novamente. Qual melhoria é mais adequada?",
    options: [
      "Exigir que o cliente memorize o tempo médio da operação",
      "Ocultar o botão de pagamento até o fim do processo",
      "Exibir o andamento da operação e confirmar quando ela terminar",
      "Apresentar a documentação completa do sistema"
    ],
    answer: 2,
    explanation: "Informar progresso e conclusão aplica a visibilidade do estado do sistema."
  },
  {
    id: "eu-029",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Linguagem familiar ao usuário",
    type: "aplicação",
    difficulty: "média",
    question: "Um aplicativo destinado ao público geral apresenta ações apenas por códigos internos usados pelos programadores. Como aproximá-lo do mundo real?",
    options: [
      "Adicionar mais códigos para cobrir todas as situações",
      "Manter os códigos e criar atalhos para usuários experientes",
      "Mover os códigos para uma janela separada sem alterar os termos",
      "Substituir os códigos por palavras e conceitos familiares ao público"
    ],
    answer: 3,
    explanation: "Compatibilidade com o mundo real exige linguagem compreensível e familiar, não jargão interno."
  },
  {
    id: "eu-030",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Recuperação do controle pelo usuário",
    type: "aplicação",
    difficulty: "fácil",
    question: "Em um editor, uma pessoa move um item por engano e não encontra como retornar ao estado anterior. Qual recurso deve ser priorizado?",
    options: [
      "Uma ação clara de desfazer, acompanhada de refazer quando necessário",
      "Um relatório técnico sobre a estrutura interna do editor",
      "A remoção de todas as opções visíveis da tela",
      "Uma mensagem que apenas confirme que a ação foi executada"
    ],
    answer: 0,
    explanation: "Desfazer e refazer são saídas que devolvem controle e liberdade ao usuário."
  },
  {
    id: "eu-031",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Aplicação de consistência e padrões",
    type: "aplicação",
    difficulty: "difícil",
    question: "Em um fluxo de cadastro, a ação de avançar recebe nomes, posições e comportamentos diferentes em cada etapa. Qual correção atende melhor às heurísticas?",
    options: [
      "Variar ainda mais os controles para destacar cada etapa",
      "Padronizar palavras, localização e comportamento das ações equivalentes",
      "Ocultar a navegação e obrigar o uso de comandos memorizados",
      "Dar o mesmo peso visual a todo o conteúdo do formulário"
    ],
    answer: 1,
    explanation: "Ações equivalentes devem manter convenções coerentes ao longo da aplicação."
  },
  {
    id: "eu-032",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Prevenção aplicada de erros",
    type: "aplicação",
    difficulty: "média",
    question: "Um formulário aceita dados incompletos e só informa a falha depois do envio. Qual alteração atua preventivamente?",
    options: [
      "Trocar a mensagem de erro por um código mais detalhado",
      "Permitir o envio repetido até que os dados coincidam",
      "Validar os dados e impedir o envio enquanto houver campos inválidos",
      "Criar um manual para explicar por que o erro ocorre"
    ],
    answer: 2,
    explanation: "A validação anterior ao envio evita que o problema aconteça."
  },
  {
    id: "eu-033",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Redução da carga de memória",
    type: "aplicação",
    difficulty: "média",
    question: "Uma aplicação exige que o usuário decore vários comandos antes de iniciar qualquer tarefa. Qual mudança reduz essa carga cognitiva?",
    options: [
      "Aumentar o número de comandos que precisam ser lembrados",
      "Retirar os rótulos para deixar a interface minimalista",
      "Substituir os comandos por documentação externa obrigatória",
      "Manter opções e ações importantes visíveis para que possam ser reconhecidas"
    ],
    answer: 3,
    explanation: "Opções visíveis favorecem reconhecimento e diminuem a necessidade de memorização."
  },
  {
    id: "eu-034",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Atalhos para usuários experientes",
    type: "aplicação",
    difficulty: "média",
    question: "Usuários frequentes repetem dezenas de vezes uma ação acessada por vários menus. Como melhorar a eficiência sem retirar o caminho usado por iniciantes?",
    options: [
      "Adicionar um atalho para a ação e manter a opção visível nos menus",
      "Remover os menus e exigir que todos memorizem o atalho",
      "Acrescentar etapas para confirmar cada acesso",
      "Transformar a ação em um texto estático"
    ],
    answer: 0,
    explanation: "Aceleradores atendem usuários experientes sem impedir que iniciantes usem o caminho visível."
  },
  {
    id: "eu-035",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Aplicação do design minimalista",
    type: "aplicação",
    difficulty: "fácil",
    question: "Um painel exibe avisos antigos, gráficos decorativos e dados sem relação com a tarefa principal. Qual intervenção é coerente com o design minimalista?",
    options: [
      "Destacar todos os elementos com a mesma intensidade",
      "Remover informações irrelevantes e preservar o conteúdo necessário à tarefa",
      "Adicionar novos gráficos para preencher os espaços vazios",
      "Transferir os dados irrelevantes para mensagens de erro"
    ],
    answer: 1,
    explanation: "O minimalismo elimina conteúdo irrelevante para manter o foco na tarefa."
  },
  {
    id: "eu-036",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Correção de mensagens de erro",
    type: "aplicação",
    difficulty: "média",
    question: "Após uma atualização falhar, o sistema mostra apenas “E-57”. Qual substituição ajuda efetivamente o usuário?",
    options: [
      "Uma tela vazia que permita tentar novamente sem explicação",
      "Uma lista de identificadores internos relacionados ao erro",
      "Uma mensagem simples que explique o problema e indique como corrigi-lo",
      "Um aviso genérico que encerre a aplicação imediatamente"
    ],
    answer: 2,
    explanation: "Mensagens claras devem explicar a falha em linguagem simples e orientar a recuperação."
  },
  {
    id: "eu-037",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Ajuda orientada à tarefa",
    type: "aplicação",
    difficulty: "difícil",
    question: "A documentação existe, mas está escondida, organizada por módulos internos e não responde às tarefas dos usuários. Qual reformulação é indicada?",
    options: [
      "Ampliar a descrição do código-fonte sem mudar a organização",
      "Manter a ajuda escondida para preservar o visual minimalista",
      "Substituir a documentação por mensagens de progresso",
      "Torná-la fácil de localizar, objetiva e estruturada pelas tarefas do usuário"
    ],
    answer: 3,
    explanation: "Ajuda e documentação devem ser encontráveis e focadas no que o usuário precisa realizar."
  },
  {
    id: "eu-038",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Aplicação do foco de IHC",
    type: "aplicação",
    difficulty: "difícil",
    question: "Um produto possui algoritmos corretos e estrutura interna estável, mas os usuários não entendem a interface. Qual frente de análise deve receber atenção imediata?",
    options: [
      "A interação nas fronteiras do sistema, foco de IHC",
      "Somente a lógica interna, porque interface não afeta usabilidade",
      "A substituição de testes por reuniões de brainstorming",
      "A criação de regras obrigatórias pelo W3C"
    ],
    answer: 0,
    explanation: "A dificuldade está na interação e na experiência na fronteira do sistema, domínio enfatizado pela IHC."
  },
  {
    id: "eu-039",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Ergonomia aplicada à interface",
    type: "aplicação",
    difficulty: "difícil",
    question: "Usuários relatam dificuldade causada pela organização dos controles da tela. A equipe propõe apenas trocar cadeiras e programar pausas. O que falta no plano?",
    options: [
      "Medir somente o desempenho do servidor",
      "Aplicar boas práticas de design de interface para melhorar a interação com o sistema",
      "Eliminar os testes com usuários e avaliar apenas o código",
      "Transformar todos os controles em textos estáticos"
    ],
    answer: 1,
    explanation: "No PDF, ergonomia em IHC orienta elementos e boas práticas do design de interface."
  },
  {
    id: "eu-040",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Correção de uma sessão de brainstorming",
    type: "aplicação",
    difficulty: "fácil",
    question: "Em uma sessão criativa, o facilitador rejeita cada sugestão assim que ela surge. Qual ajuste recupera a lógica do brainstorming?",
    options: [
      "Permitir somente ideias apresentadas pela gerência",
      "Encerrar a reunião e definir metas sem novas sugestões",
      "Adiar críticas e julgamentos, avaliando as ideias somente depois da geração",
      "Selecionar a primeira ideia antes que outras sejam propostas"
    ],
    answer: 2,
    explanation: "A geração deve ocorrer sem críticas; avaliação e filtragem vêm depois."
  },
  {
    id: "eu-041",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Diversidade de perspectivas no brainstorming",
    type: "aplicação",
    difficulty: "média",
    question: "Uma equipe quer ampliar a variedade de soluções geradas para uma interface. Qual organização da reunião é mais alinhada ao material?",
    options: [
      "Convidar apenas pessoas que já defendem a mesma solução",
      "Limitar as propostas às ideias previamente aprovadas",
      "Usar a reunião apenas para distribuir metas e prazos",
      "Reunir pessoas com perspectivas diferentes e aceitar contribuições sem julgamento inicial"
    ],
    answer: 3,
    explanation: "Perspectivas diversas e ausência de crítica na geração estimulam criatividade e quantidade de ideias."
  },
  {
    id: "eu-042",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Escolha de baixa fidelidade",
    type: "aplicação",
    difficulty: "fácil",
    question: "No início do projeto, a equipe deseja comparar rapidamente várias propostas e receber comentários antes de programar. Qual abordagem escolher?",
    options: [
      "Criar esboços em papel de baixa fidelidade",
      "Finalizar o produto antes de pedir qualquer retorno",
      "Produzir somente documentação técnica interna",
      "Executar testes realistas em uma interface já implantada"
    ],
    answer: 0,
    explanation: "Protótipos de baixa fidelidade são rápidos e favorecem colaboração e feedback precoce."
  },
  {
    id: "eu-043",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Escolha de alta fidelidade",
    type: "aplicação",
    difficulty: "média",
    question: "Após definir o fluxo principal, a equipe precisa de uma experiência interativa próxima do produto final para testes mais realistas. O que deve produzir?",
    options: [
      "Uma lista de ideias sem avaliação",
      "Um protótipo de alta fidelidade criado em software",
      "Somente desenhos estáticos em papel",
      "Um relatório sobre barreiras urbanísticas"
    ],
    answer: 1,
    explanation: "A alta fidelidade oferece interação e proximidade com o produto final para testes realistas."
  },
  {
    id: "eu-044",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Seleção de objetos de interação",
    type: "aplicação",
    difficulty: "difícil",
    question: "Um projetista precisa escolher elementos que o usuário manipulará diretamente para executar tarefas. Qual conjunto atende ao requisito?",
    options: [
      "Títulos estáticos, parágrafos e janelas",
      "Rótulos, títulos e textos explicativos",
      "Botões, combo boxes e barra de ferramentas",
      "Janelas, parágrafos e caixas de texto apenas informativas"
    ],
    answer: 2,
    explanation: "Botões, combo boxes e barras de ferramentas são controles de interação direta."
  },
  {
    id: "eu-045",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Aplicação do ensaio de interação",
    type: "aplicação",
    difficulty: "difícil",
    question: "Uma equipe deseja descobrir problemas reais de uso observando como as pessoas executam tarefas no produto. Qual procedimento atende ao objetivo?",
    options: [
      "Examinar somente as estruturas internas do código",
      "Pedir aos desenvolvedores que imaginem o comportamento dos usuários",
      "Realizar brainstorming sem permitir o uso do produto",
      "Conduzir um ensaio de interação com usuários reais realizando tarefas"
    ],
    answer: 3,
    explanation: "O ensaio observa usuários reais em tarefas para identificar problemas concretos de interação."
  },
  {
    id: "eu-046",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Interferências no ensaio em laboratório",
    type: "aplicação",
    difficulty: "fácil",
    question: "Durante um teste em laboratório, a equipe percebe que o ambiente interfere no comportamento dos participantes. Como essa ocorrência deve ser registrada?",
    options: [
      "Como possível desvantagem do ensaio em laboratório",
      "Como prova de que o sistema possui alta satisfação",
      "Como benefício da prototipação em papel",
      "Como evidência de prevenção de erros"
    ],
    answer: 0,
    explanation: "O PDF aponta a possibilidade de interferências como desvantagem do ensaio em laboratório."
  },
  {
    id: "eu-047",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Quantidade de participantes no ensaio",
    type: "aplicação",
    difficulty: "média",
    question: "Uma primeira rodada de ensaio revelou poucos problemas, e a equipe deseja ampliar a identificação de dificuldades de uso. Segundo o material, qual decisão tende a ajudar?",
    options: [
      "Substituir usuários por inspeção do código-fonte",
      "Incluir um número maior de usuários no ensaio",
      "Reduzir as tarefas até que nenhum problema apareça",
      "Impedir a observação do comportamento dos participantes"
    ],
    answer: 1,
    explanation: "O material associa um número maior de usuários a mais problemas encontrados."
  },
  {
    id: "eu-048",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Aplicação das diretrizes WCAG",
    type: "aplicação",
    difficulty: "fácil",
    question: "Uma equipe Web procura orientações para tornar seu conteúdo acessível a pessoas com deficiência. Qual encaminhamento está correto?",
    options: [
      "Consultar a WAI como se fosse uma tecnologia de controle do cursor",
      "Usar a ATAG como guia específico para barreiras urbanísticas",
      "Aplicar as diretrizes WCAG, entendendo-as como recomendações de acessibilidade de conteúdo Web",
      "Aguardar regras punitivas obrigatórias emitidas pelo W3C"
    ],
    answer: 2,
    explanation: "A WCAG reúne diretrizes para tornar conteúdo Web acessível; o W3C oferece recomendações, não punições."
  },
  {
    id: "eu-049",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Escolha de tecnologias assistivas",
    type: "aplicação",
    difficulty: "média",
    question: "Três pessoas precisam, respectivamente, ouvir o texto da tela, controlar o cursor com um dispositivo de apontamento e ampliar textos e imagens. Quais recursos devem receber?",
    options: [
      "Ampliador, leitor de tela e joystick",
      "Joystick, ampliador e leitor de tela",
      "Leitor de tela, ampliador e joystick",
      "Leitor de tela, joystick e ampliador"
    ],
    answer: 3,
    explanation: "Leitor de tela converte texto em voz, joystick controla o cursor e ampliador aumenta o conteúdo visual."
  },
  {
    id: "eu-050",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Diagnóstico de barreiras de acessibilidade",
    type: "aplicação",
    difficulty: "difícil",
    question: "Uma auditoria encontra obstáculos na calçada, um site incompatível com leitor de tela, discriminação e conteúdo difícil de compreender. Como as barreiras devem ser classificadas, nessa ordem?",
    options: [
      "Urbanística, tecnológica, atitudinal e mental ou cognitiva",
      "Tecnológica, urbanística, mental ou cognitiva e atitudinal",
      "Atitudinal, mental ou cognitiva, urbanística e tecnológica",
      "Mental ou cognitiva, atitudinal, tecnológica e urbanística"
    ],
    answer: 0,
    explanation: "Espaço físico, acesso digital, preconceito e compreensão correspondem às quatro categorias indicadas."
  },
  {
    id: "eu-051",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Eficácia e eficiência",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "fácil",
    question: "Um usuário concluiu a tarefa corretamente, mas gastou tempo e cliques em excesso. Classificar o problema como falta de eficácia é adequado?",
    options: [
      "Não; houve eficácia na conclusão, mas a eficiência foi prejudicada",
      "Sim; eficácia mede exclusivamente tempo e quantidade de cliques",
      "Sim; qualquer esforço elevado impede que a tarefa seja considerada concluída",
      "Não; o único componente afetado é a satisfação, independentemente do esforço"
    ],
    answer: 0,
    explanation: "Concluir a tarefa demonstra eficácia; tempo e esforço excessivos indicam baixa eficiência."
  },
  {
    id: "eu-052",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Definição ISO de usabilidade",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Um resumo substituiu eficácia e eficiência por “facilidade” e “interatividade” na definição da ISO 9241-11. Qual correção deve ser feita?",
    options: [
      "Manter a troca, pois os termos são equivalentes na definição",
      "Restaurar eficácia, eficiência e satisfação; facilidade e interatividade são relacionadas, mas não formam a definição apresentada",
      "Manter somente facilidade, pois satisfação não integra usabilidade",
      "Trocar todos os termos por consistência, acessibilidade e ergonomia"
    ],
    answer: 1,
    explanation: "O PDF apresenta eficácia, eficiência e satisfação como resultados centrais da definição ISO."
  },
  {
    id: "eu-053",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Usabilidade e contexto",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Uma equipe conclui que, por funcionar bem com especialistas, o sistema será igualmente usável para qualquer pessoa e objetivo. Onde está o erro?",
    options: [
      "Na ausência de uma medida obrigatória de quantidade de telas",
      "Na falta de uma avaliação exclusiva da lógica interna",
      "Em ignorar que usuários, objetivos e contexto de uso são específicos",
      "Em considerar especialistas, pois somente iniciantes podem avaliar usabilidade"
    ],
    answer: 2,
    explanation: "A usabilidade não é absoluta; ela depende dos usuários, objetivos e contexto avaliados."
  },
  {
    id: "eu-054",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Visibilidade e mensagens de erro",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Uma operação longa não mostra andamento, embora o sistema apresente mensagens claras quando ocorre uma falha. Qual problema continua sem solução?",
    options: [
      "A compatibilidade com o mundo real",
      "A ajuda e documentação",
      "A flexibilidade para usuários experientes",
      "A visibilidade do estado do sistema"
    ],
    answer: 3,
    explanation: "Mensagens de erro não substituem a necessidade de informar o progresso e o estado atual do sistema."
  },
  {
    id: "eu-055",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Mundo real e reconhecimento",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "fácil",
    question: "Trocar códigos técnicos por termos conhecidos pelo público foi atribuído ao reconhecimento em vez da memorização. Qual classificação é mais precisa?",
    options: [
      "Compatibilidade entre o sistema e o mundo real",
      "Controle e liberdade do usuário",
      "Prevenção de erros",
      "Ajuda e documentação"
    ],
    answer: 0,
    explanation: "Usar linguagem familiar aproxima o sistema do mundo real; reconhecimento trata de reduzir a carga de memória."
  },
  {
    id: "eu-056",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Controle e flexibilidade",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Uma interface permite desfazer ações, mas não oferece atalhos para tarefas frequentes. Qual diagnóstico evita confundir duas heurísticas?",
    options: [
      "Falha em controle e liberdade, mas atende plenamente à flexibilidade",
      "Atende ao controle e liberdade, mas pode melhorar a flexibilidade e eficiência de uso",
      "Falha apenas em compatibilidade com o mundo real",
      "Atende às duas heurísticas porque desfazer também é um acelerador"
    ],
    answer: 1,
    explanation: "Desfazer oferece controle; atalhos são aceleradores ligados à flexibilidade e eficiência."
  },
  {
    id: "eu-057",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Consistência e peso visual",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Um aluno afirma que consistência exige dar exatamente o mesmo peso visual a todos os elementos. Como corrigir essa interpretação?",
    options: [
      "Consistência exige remover todos os padrões da aplicação",
      "Consistência significa usar palavras diferentes para ações semelhantes",
      "Consistência mantém palavras, situações e ações coerentes; não exige peso visual idêntico para tudo",
      "Consistência é apenas outro nome para design maximalista"
    ],
    answer: 2,
    explanation: "O material considera verdadeira a manutenção de padrões, mas falsa a igualdade de peso para todos os atributos."
  },
  {
    id: "eu-058",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Prevenção e recuperação de erros",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Um formulário bloqueia dados inválidos, mas, quando outra falha ocorre, exibe somente um código técnico. Qual leitura está correta?",
    options: [
      "As duas heurísticas foram atendidas porque a validação resolve qualquer erro",
      "A prevenção falhou, mas a mensagem técnica atende à recuperação",
      "O problema pertence apenas à estética minimalista",
      "A prevenção foi aplicada, mas falta ajuda clara para reconhecer e corrigir a outra falha"
    ],
    answer: 3,
    explanation: "Bloquear dados inválidos previne erros; códigos sem orientação não ajudam na compreensão e correção."
  },
  {
    id: "eu-059",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Reconhecimento e memorização",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "fácil",
    question: "A expressão “memorização em vez de reconhecimento” foi apresentada como uma heurística de Nielsen. Qual é a formulação correta?",
    options: [
      "Reconhecimento em vez de memorização, mantendo opções importantes visíveis",
      "Memorização obrigatória com retirada de rótulos e menus",
      "Reconhecimento apenas depois que o usuário decorar os comandos",
      "Memorização para iniciantes e ausência de opções para experientes"
    ],
    answer: 0,
    explanation: "A heurística reduz a carga de memória ao favorecer opções e ações reconhecíveis."
  },
  {
    id: "eu-060",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Atalhos e opções visíveis",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Para aumentar a eficiência, uma equipe remove todos os menus e obriga iniciantes a decorar atalhos. Qual ajuste evita esse erro?",
    options: [
      "Manter apenas atalhos, mas aumentar sua quantidade",
      "Usar atalhos como aceleradores para experientes sem eliminar opções reconhecíveis para os demais",
      "Remover atalhos e exigir uma sequência mais longa de telas",
      "Substituir menus e atalhos por códigos de erro"
    ],
    answer: 1,
    explanation: "Atalhos aceleram usuários experientes, mas não devem transformar reconhecimento em memorização obrigatória."
  },
  {
    id: "eu-061",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Minimalismo e hierarquia visual",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Uma tela remove informações irrelevantes, mas o avaliador diz que ela só será minimalista se todos os elementos restantes tiverem igual destaque. Qual conclusão está correta?",
    options: [
      "O avaliador está certo porque minimalismo elimina qualquer hierarquia",
      "A remoção de informações relevantes também seria necessária",
      "Remover conteúdo irrelevante atende ao minimalismo; peso visual idêntico para tudo não é exigido",
      "Minimalismo significa acrescentar informações até preencher a tela"
    ],
    answer: 2,
    explanation: "Design minimalista reduz conteúdo irrelevante; o PDF rejeita a ideia de igual peso para todos os atributos."
  },
  {
    id: "eu-062",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Mensagens de erro e documentação",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Uma equipe trata mensagem de erro e documentação como se tivessem a mesma função. Qual distinção está correta?",
    options: [
      "Mensagens de erro devem descrever a estrutura interna; documentação deve apenas mostrar códigos",
      "Mensagens de erro substituem qualquer documentação, mesmo em tarefas complexas",
      "Documentação serve apenas para especialistas, enquanto erros devem ficar sem explicação",
      "Mensagens claras apoiam reconhecimento e correção da falha; documentação deve ser encontrável e focada na tarefa"
    ],
    answer: 3,
    explanation: "A recuperação orienta a falha ocorrida; a documentação apoia a realização de tarefas e deve ser fácil de encontrar."
  },
  {
    id: "eu-063",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "IHC e interior do sistema",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Um relatório atribui algoritmos e lógica interna à IHC e interação nas fronteiras à Engenharia de Software. Qual revisão é necessária?",
    options: [
      "Inverter a associação: interior do sistema é enfatizado pela Engenharia de Software; fronteiras e interação, pela IHC",
      "Manter a associação porque as áreas têm focos opostos aos descritos no PDF",
      "Classificar ambos os focos exclusivamente como ergonomia física",
      "Retirar a interação da análise, pois nenhuma das áreas a considera"
    ],
    answer: 0,
    explanation: "O PDF contrasta o interior técnico da Engenharia de Software com as fronteiras estudadas pela IHC."
  },
  {
    id: "eu-064",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Erro comum - perspectiva de mídia",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Uma plataforma social funciona como canal de comunicação entre pessoas, mas foi classificada como parceiro de discurso. Qual correção está de acordo com o PDF?",
    options: [
      "Manter parceiro de discurso, pois toda comunicação entre pessoas simula um único assistente",
      "Classificar como mídia, pois o sistema atua como canal de comunicação entre pessoas",
      "Classificar como ferramenta, pois qualquer plataforma social é um protótipo de baixa fidelidade",
      "Classificar como sistema, pois a comunicação elimina a interação do usuário"
    ],
    answer: 1,
    explanation: "Na perspectiva de mídia, o sistema funciona como canal de comunicação entre pessoas, como ocorre em uma plataforma social."
  },
  {
    id: "eu-065",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Geração e avaliação no brainstorming",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "fácil",
    question: "Dizer que ideias nunca podem ser avaliadas em um brainstorming, nem após a fase criativa, está correto?",
    options: [
      "Sim, porque toda avaliação elimina definitivamente a criatividade",
      "Sim, mas somente quando participam pessoas com perspectivas diferentes",
      "Não; a geração ocorre sem julgamento, e a avaliação ou filtragem acontece depois",
      "Não; as ideias devem ser avaliadas antes de serem apresentadas"
    ],
    answer: 2,
    explanation: "A ausência de crítica vale durante a geração; depois, as ideias podem ser avaliadas e filtradas."
  },
  {
    id: "eu-066",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Brainstorming e reunião de planejamento",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Uma reunião serve apenas para definir metas e planejar uma campanha, sem geração livre de ideias. Chamá-la de brainstorming é adequado?",
    options: [
      "Sim, porque toda reunião com coordenador é brainstorming",
      "Sim, desde que as metas sejam definidas sem participação",
      "Sim, porque planejamento e geração criativa são a mesma etapa",
      "Não; brainstorming busca produzir ideias sem crítica inicial, não apenas definir metas ou planejar"
    ],
    answer: 3,
    explanation: "O PDF diferencia brainstorming de reuniões voltadas apenas a metas ou planejamento."
  },
  {
    id: "eu-067",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Baixa e alta fidelidade",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "fácil",
    question: "Qual comparação não inverte as características dos protótipos de baixa e alta fidelidade?",
    options: [
      "Baixa fidelidade usa esboços rápidos; alta fidelidade é interativa e próxima do produto final",
      "Baixa fidelidade exige software completo; alta fidelidade utiliza apenas papel",
      "Baixa fidelidade prioriza testes realistas finais; alta fidelidade evita interação",
      "Os dois tipos exigem o mesmo nível de acabamento e recursos"
    ],
    answer: 0,
    explanation: "Esboços em papel caracterizam baixa fidelidade; interação próxima do produto final caracteriza alta fidelidade."
  },
  {
    id: "eu-068",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Benefício da baixa fidelidade",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Uma equipe rejeita protótipos em papel por não oferecerem precisão gráfica nem desempenho técnico. Que ponto ela deixou de considerar?",
    options: [
      "Que papel é usado para medir a velocidade real do produto",
      "Que o benefício principal é facilitar colaboração e feedback rápido, não validar performance técnica",
      "Que baixa fidelidade substitui todos os testes com usuários",
      "Que esboços em papel são classificados como alta fidelidade"
    ],
    answer: 1,
    explanation: "A baixa fidelidade favorece colaboração e retorno rápido, sem pretender reproduzir precisão ou desempenho final."
  },
  {
    id: "eu-069",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Objetos, textos e janelas",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "média",
    question: "Um inventário classificou rótulos estáticos e janelas como objetos de interação, mas excluiu combo boxes. Qual correção está alinhada ao PDF?",
    options: [
      "Manter a classificação, pois contêineres são sempre controles diretos",
      "Incluir somente os rótulos, pois textos são manipuláveis por definição",
      "Incluir combo boxes; textos estáticos e janelas como contêineres não são objetos de interação em si",
      "Excluir todos os elementos, inclusive botões e barras de ferramentas"
    ],
    answer: 2,
    explanation: "Combo boxes são controles diretos; rótulos estáticos e janelas-contêiner não entram nessa categoria."
  },
  {
    id: "eu-070",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Participantes e interferências no ensaio",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Um relatório afirma que aumentar o número de usuários revela menos problemas e que interferências do laboratório são uma vantagem. Qual correção é necessária?",
    options: [
      "Apenas a primeira afirmação está errada; interferências são sempre benéficas",
      "Apenas a segunda está errada; mais usuários reduzem problemas encontrados",
      "As duas estão corretas segundo o material",
      "As duas estão invertidas: mais usuários tendem a revelar mais problemas, e interferências são desvantagem"
    ],
    answer: 3,
    explanation: "O PDF associa mais participantes a mais achados e trata interferências do laboratório como desvantagem."
  },
  {
    id: "eu-071",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Custos e interferências do ensaio",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Ao revisar vantagens e desvantagens do ensaio, um aluno lista “alto custo de investimento” como desvantagem e “interferência do laboratório” como vantagem. Qual leitura corrige os dois itens?",
    options: [
      "Interferências são desvantagem; alto custo não é o item indicado, pois o material aponta baixo custo com software como vantagem",
      "Alto custo e interferências são duas vantagens do ensaio",
      "Alto custo é desvantagem, e interferências são sempre irrelevantes",
      "Os dois itens descrevem características de protótipos de papel"
    ],
    answer: 0,
    explanation: "O material marca interferências como desvantagem e baixo custo com software como vantagem."
  },
  {
    id: "eu-072",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "W3C e obrigatoriedade",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Uma empresa diz que o W3C cria apenas regras obrigatórias e pune desenvolvedores que não as seguem. O que o PDF sustenta?",
    options: [
      "O W3C aplica punições, mas não publica recomendações",
      "O W3C oferece padrões, diretrizes e recomendações; o material não o apresenta como órgão punitivo",
      "O W3C é uma tecnologia assistiva para controlar o cursor",
      "O W3C trata exclusivamente de barreiras urbanísticas"
    ],
    answer: 1,
    explanation: "O W3C orienta profissionais com padrões e recomendações para a Web, sem a função punitiva descrita."
  },
  {
    id: "eu-073",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "WAI e WCAG",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Um documento chama a WAI de conjunto de diretrizes para conteúdo e a WCAG de iniciativa geral do W3C. Como desfazer a troca?",
    options: [
      "WAI e WCAG são sinônimos e não precisam ser diferenciadas",
      "WAI trata de ferramentas de autoria; WCAG controla dispositivos de apontamento",
      "WAI é a iniciativa do W3C para acessibilidade; WCAG reúne diretrizes para conteúdo Web acessível",
      "WAI é uma barreira tecnológica; WCAG é uma regra urbanística"
    ],
    answer: 2,
    explanation: "A WAI é a iniciativa de acessibilidade do W3C, enquanto a WCAG orienta o conteúdo Web."
  },
  {
    id: "eu-074",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "WCAG e ATAG",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Qual comparação evita confundir WCAG com ATAG?",
    options: [
      "WCAG orienta ferramentas de autoria; ATAG mede satisfação do usuário",
      "WCAG controla o cursor; ATAG converte texto em voz",
      "WCAG e ATAG tratam exclusivamente de obstáculos em ruas",
      "WCAG orienta acessibilidade do conteúdo Web; ATAG orienta ferramentas usadas para produzir esse conteúdo"
    ],
    answer: 3,
    explanation: "WCAG é voltada ao conteúdo Web, enquanto ATAG trata de ferramentas de autoria."
  },
  {
    id: "eu-075",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Barreiras e tecnologias assistivas",
    type: "pegadinha_comparação_erro_comum",
    difficulty: "difícil",
    question: "Qual linha apresenta quatro associações corretas, sem confundir barreiras com recursos assistivos?",
    options: [
      "Leitor de tela - texto em voz; buraco na rua - barreira urbanística; discriminação - barreira atitudinal; conteúdo incompreensível - barreira cognitiva",
      "Leitor de tela - controle do cursor; buraco na rua - barreira tecnológica; discriminação - barreira urbanística; conteúdo incompreensível - barreira atitudinal",
      "Joystick - ampliação de imagens; site inacessível - barreira urbanística; preconceito - barreira tecnológica; baixa visão - barreira cognitiva",
      "Ampliador - conversão de texto em voz; obstáculo físico - barreira mental; exclusão social - barreira tecnológica; site sem acessibilidade - barreira atitudinal"
    ],
    answer: 0,
    explanation: "A primeira linha associa corretamente o recurso de voz e as barreiras física, atitudinal e cognitiva."
  },
  {
    id: "eu-076",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Interpretação de métricas da ISO 9241-11",
    type: "simulado_prova",
    difficulty: "média",
    question: "Em um teste, a equipe registra a proporção de tarefas concluídas, o tempo e os cliques necessários e as respostas a um questionário de experiência. Como os dados devem ser associados?",
    options: [
      "Conclusão à eficácia, tempo e cliques à eficiência, questionário à satisfação",
      "Conclusão à satisfação, tempo e cliques à eficácia, questionário à eficiência",
      "Conclusão à eficiência, tempo e cliques à satisfação, questionário à eficácia",
      "Todos os dados exclusivamente à eficácia"
    ],
    answer: 0,
    explanation: "A ISO distingue alcance do objetivo, esforço empregado e percepção da experiência."
  },
  {
    id: "eu-077",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Usabilidade em contextos distintos",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Especialistas concluem rapidamente uma tarefa e avaliam bem o sistema, mas iniciantes falham ao buscar outro objetivo. Qual conclusão é mais consistente com a ISO 9241-11?",
    options: [
      "O sistema é universalmente usável porque um grupo teve bom desempenho",
      "A avaliação deve considerar separadamente usuários, objetivos e contexto de uso",
      "A diferença entre os grupos prova apenas um problema de código interno",
      "Satisfação e eficiência deixam de importar quando existem especialistas"
    ],
    answer: 1,
    explanation: "A usabilidade é definida para usuários e objetivos específicos dentro de determinado contexto."
  },
  {
    id: "eu-078",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Heurísticas combinadas de Nielsen",
    type: "simulado_prova",
    difficulty: "fácil",
    question: "Uma interface informa o progresso de um envio e substitui termos técnicos por palavras conhecidas pelo público. Quais heurísticas são atendidas?",
    options: [
      "Prevenção de erros e ajuda documental",
      "Flexibilidade de uso e design minimalista",
      "Visibilidade do estado e compatibilidade com o mundo real",
      "Controle do usuário e reconhecimento em vez de memorização"
    ],
    answer: 2,
    explanation: "O progresso informa o estado; a linguagem familiar aproxima a interface do mundo real."
  },
  {
    id: "eu-079",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Afirmativas sobre consistência e reconhecimento",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Analise: I. Consistência exige igual peso visual para todos os elementos. II. Ações semelhantes devem manter padrões ao longo da aplicação. III. Design minimalista procura maximizar informações. IV. Opções visíveis favorecem reconhecimento. Está correto o que se afirma em:",
    options: [
      "I e III, apenas",
      "I, II e IV, apenas",
      "II e III, apenas",
      "II e IV, apenas"
    ],
    answer: 3,
    explanation: "II e IV estão corretas; consistência não exige peso idêntico e minimalismo remove conteúdo irrelevante."
  },
  {
    id: "eu-080",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Reconhecimento, flexibilidade e minimalismo",
    type: "simulado_prova",
    difficulty: "média",
    question: "Um painel mantém comandos importantes visíveis, oferece atalhos para ações frequentes e remove dados sem relação com a tarefa. A análise correta é:",
    options: [
      "Reconhecimento em vez de memorização, flexibilidade de uso e design minimalista",
      "Compatibilidade com o mundo real, prevenção de erros e documentação",
      "Controle e liberdade, visibilidade do estado e recuperação de erros",
      "Eficiência, ergonomia física e barreira urbanística"
    ],
    answer: 0,
    explanation: "Opções visíveis, aceleradores e ausência de conteúdo irrelevante correspondem às três heurísticas."
  },
  {
    id: "eu-081",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Perspectiva de parceiro de discurso",
    type: "simulado_prova",
    difficulty: "fácil",
    question: "Um assistente conversa de forma bidirecional e age como um ser humano durante a interação. Qual perspectiva de interação descreve esse comportamento?",
    options: [
      "Parceiro de discurso",
      "Mídia",
      "Objeto de interação",
      "Barreira tecnológica"
    ],
    answer: 0,
    explanation: "O parceiro de discurso age como um ser humano e mantém comunicação bidirecional, semelhante a um assistente inteligente."
  },
  {
    id: "eu-082",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Controle e aceleradores",
    type: "simulado_prova",
    difficulty: "média",
    question: "Um editor permite desfazer alterações e também oferece teclas de atalho a quem executa comandos repetidamente. Quais heurísticas aparecem, nessa ordem?",
    options: [
      "Prevenção de erros e estética minimalista",
      "Visibilidade do estado e consistência",
      "Controle e liberdade do usuário; flexibilidade e eficiência de uso",
      "Ajuda documental; compatibilidade com o mundo real"
    ],
    answer: 2,
    explanation: "Desfazer devolve controle; atalhos aceleram o trabalho de usuários experientes."
  },
  {
    id: "eu-083",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Plano de ajuda ao usuário",
    type: "simulado_prova",
    difficulty: "média",
    question: "A documentação está escondida e organizada pela arquitetura interna, enquanto as falhas exibem códigos sem orientação. Qual plano corrige os dois problemas?",
    options: [
      "Aumentar os códigos e manter a documentação no mesmo local",
      "Eliminar a documentação e registrar somente o estado do sistema",
      "Reorganizar a ajuda pelo código e ocultar mensagens de falha",
      "Tornar a documentação encontrável e focada na tarefa, além de usar mensagens de erro claras"
    ],
    answer: 3,
    explanation: "Documentação deve apoiar tarefas; mensagens de erro devem explicar o problema e orientar a correção."
  },
  {
    id: "eu-084",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Acessibilidade Web no resumo",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Analise conforme o PDF: I. A maioria dos sites brasileiros não é completamente acessível. II. O W3C oferece diretrizes e recomendações, sem a função punitiva descrita no material. III. A WCAG orienta a acessibilidade do conteúdo Web. Quais afirmações estão corretas?",
    options: [
      "Apenas I e II",
      "Apenas I e III",
      "Apenas II e III",
      "I, II e III"
    ],
    answer: 3,
    explanation: "As três afirmações constam no resumo: acessibilidade ainda é limitada, o W3C recomenda diretrizes e a WCAG trata do conteúdo Web acessível."
  },
  {
    id: "eu-085",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Sequência de brainstorming",
    type: "simulado_prova",
    difficulty: "fácil",
    question: "Qual sequência representa corretamente uma sessão de brainstorming?",
    options: [
      "Julgar cada sugestão, gerar poucas ideias e depois definir o problema",
      "Gerar muitas ideias sem crítica inicial e avaliá-las ou filtrá-las posteriormente",
      "Selecionar uma solução antes da reunião e impedir novas contribuições",
      "Usar o encontro apenas para distribuir metas e prazos"
    ],
    answer: 1,
    explanation: "A técnica separa geração livre de ideias e avaliação posterior."
  },
  {
    id: "eu-086",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Estratégia de prototipação",
    type: "simulado_prova",
    difficulty: "média",
    question: "Uma equipe quer primeiro comparar ideias rapidamente e, depois, realizar testes próximos da experiência final. Qual estratégia é adequada?",
    options: [
      "Começar e terminar com documentos de código, sem protótipos",
      "Usar alta fidelidade para rascunhos em papel e baixa fidelidade para testes realistas",
      "Começar com baixa fidelidade em papel e avançar para alta fidelidade interativa",
      "Implantar o produto antes de recolher qualquer feedback"
    ],
    answer: 2,
    explanation: "Papel facilita exploração e retorno rápido; alta fidelidade permite testes mais realistas."
  },
  {
    id: "eu-087",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Afirmativas sobre objetos de interação",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Considere: I. Botões são objetos de interação. II. Rótulos estáticos não são objetos de interação. III. Uma janela é contêiner, não objeto de interação em si. IV. Combo boxes e barras de ferramentas são objetos de interação. Está correto o que se afirma em:",
    options: [
      "I e II, apenas",
      "II e III, apenas",
      "I, III e IV, apenas",
      "I, II, III e IV"
    ],
    answer: 3,
    explanation: "As quatro afirmações seguem a classificação apresentada no PDF."
  },
  {
    id: "eu-088",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Identificação do ensaio de interação",
    type: "simulado_prova",
    difficulty: "fácil",
    question: "Participantes reais executam tarefas enquanto avaliadores observam e comparam seus comportamentos. Que técnica está sendo empregada?",
    options: [
      "Ensaio de interação",
      "Brainstorming",
      "Inspeção do código interno",
      "Prototipação em papel"
    ],
    answer: 0,
    explanation: "O ensaio observa usuários reais durante tarefas para identificar problemas de uso."
  },
  {
    id: "eu-089",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Afirmativas sobre ensaio em laboratório",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Avalie: I. Aumentar participantes tende a revelar menos problemas. II. Interferências do laboratório são uma vantagem. III. Planejar e executar são as únicas etapas necessárias. Segundo o material, as afirmativas são:",
    options: [
      "Todas verdadeiras",
      "Todas falsas",
      "Apenas I e III verdadeiras",
      "Apenas II verdadeira"
    ],
    answer: 1,
    explanation: "Mais usuários revelam mais problemas, interferências são desvantagem e o ensaio possui mais etapas."
  },
  {
    id: "eu-090",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Ecossistema de acessibilidade Web",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Uma equipe procura, respectivamente, a iniciativa de acessibilidade do W3C, diretrizes para conteúdo Web e diretrizes para ferramentas de autoria. Quais referências deve consultar?",
    options: [
      "WCAG, W3C e WAI",
      "ATAG, WCAG e W3C",
      "WAI, WCAG e ATAG",
      "W3C, ATAG e WAI"
    ],
    answer: 2,
    explanation: "WAI é a iniciativa; WCAG orienta conteúdo; ATAG orienta ferramentas de autoria."
  },
  {
    id: "eu-091",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Natureza das recomendações do W3C",
    type: "simulado_prova",
    difficulty: "média",
    question: "Um gerente afirma que só adotará acessibilidade após receber uma punição do W3C. Qual resposta corresponde ao material?",
    options: [
      "O W3C pune primeiro e publica recomendações depois",
      "A função do W3C é responder dúvidas de programação em tempo real",
      "O W3C trata somente de obstáculos em ruas e calçadas",
      "O W3C oferece padrões e recomendações para uma Web mais acessível, não a punição descrita"
    ],
    answer: 3,
    explanation: "O W3C orienta o desenvolvimento Web por diretrizes e recomendações."
  },
  {
    id: "eu-092",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Tecnologias assistivas em prova",
    type: "simulado_prova",
    difficulty: "fácil",
    question: "Considere as funções: I. leitor de tela converte texto em voz; II. joystick controla o cursor; III. ampliador aumenta textos e imagens. A avaliação correta é:",
    options: [
      "I, II e III estão corretas",
      "Apenas I e II estão corretas",
      "Apenas II e III estão corretas",
      "Apenas I está correta"
    ],
    answer: 0,
    explanation: "As três associações correspondem às funções descritas para essas tecnologias assistivas."
  },
  {
    id: "eu-093",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Correção de barreiras trocadas",
    type: "simulado_prova",
    difficulty: "média",
    question: "Uma auditoria chamou um site incompatível com leitor de tela de barreira urbanística e um obstáculo na calçada de barreira tecnológica. Qual correção deve constar no relatório?",
    options: [
      "As duas classificações devem ser mantidas",
      "O site representa barreira tecnológica, e o obstáculo físico representa barreira urbanística",
      "O site representa barreira atitudinal, e o obstáculo representa barreira cognitiva",
      "Os dois casos representam somente tecnologias assistivas"
    ],
    answer: 1,
    explanation: "Inacessibilidade digital é tecnológica; obstáculos no espaço físico são urbanísticos."
  },
  {
    id: "eu-094",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Auditoria integrada de acessibilidade",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Um portal não funciona com leitor de tela, sua equipe discrimina usuários e o conteúdo é difícil de compreender. Qual diagnóstico reúne as três barreiras?",
    options: [
      "Urbanística, tecnológica e física",
      "Atitudinal, urbanística e tecnológica",
      "Tecnológica, atitudinal e mental ou cognitiva",
      "Mental ou cognitiva, tecnológica e urbanística"
    ],
    answer: 2,
    explanation: "O portal cria barreira tecnológica, a discriminação é atitudinal e a compreensão envolve barreira cognitiva."
  },
  {
    id: "eu-095",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Sequência de heurísticas",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Julgue: I. Mostrar progresso atende à visibilidade. II. Usar jargão técnico aproxima o sistema do mundo real. III. Desfazer devolve controle ao usuário. IV. Ocultar opções reduz memorização. A sequência correta é:",
    options: [
      "V, V, F, F",
      "F, V, V, F",
      "F, F, V, V",
      "V, F, V, F"
    ],
    answer: 3,
    explanation: "I e III são verdadeiras; jargão e opções ocultas contrariam as heurísticas indicadas."
  },
  {
    id: "eu-096",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Redesign por múltiplas heurísticas",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Qual proposta corrige simultaneamente falta de retorno, linguagem técnica, inconsistência entre telas e envio de dados inválidos?",
    options: [
      "Exibir o estado, usar termos familiares, padronizar ações e validar dados antes do envio",
      "Ocultar o estado, manter códigos, variar controles e explicar erros somente depois",
      "Criar atalhos, retirar rótulos, aumentar informações e eliminar confirmações",
      "Adicionar documentação técnica sem alterar a interface"
    ],
    answer: 0,
    explanation: "A proposta aplica visibilidade, mundo real, consistência e prevenção de erros."
  },
  {
    id: "eu-097",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Comparação de resultados de usabilidade",
    type: "simulado_prova",
    difficulty: "média",
    question: "Após um redesign, a mesma proporção de usuários conclui a tarefa, o tempo médio diminui e as avaliações de experiência pioram. O que mudou?",
    options: [
      "A eficácia aumentou, a eficiência caiu e a satisfação não mudou",
      "A eficácia permaneceu, a eficiência melhorou e a satisfação piorou",
      "A eficácia caiu, a eficiência permaneceu e a satisfação melhorou",
      "Os três componentes necessariamente melhoraram"
    ],
    answer: 1,
    explanation: "Conclusão igual mantém a eficácia; menor tempo melhora eficiência; avaliações piores reduzem satisfação."
  },
  {
    id: "eu-098",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Processo de ideação e prototipação",
    type: "simulado_prova",
    difficulty: "média",
    question: "Qual processo combina corretamente brainstorming e prototipação ao longo do projeto?",
    options: [
      "Criticar ideias na geração, implantar o produto e só depois desenhar",
      "Definir uma única ideia sem discussão e criar apenas documentação",
      "Gerar ideias sem julgamento, filtrá-las, testar esboços em papel e depois produzir protótipo interativo",
      "Começar com alta fidelidade em papel e terminar com baixa fidelidade em software"
    ],
    answer: 2,
    explanation: "O processo preserva geração livre, avaliação posterior e evolução de baixa para alta fidelidade."
  },
  {
    id: "eu-099",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Afirmativas integradas de IHC",
    type: "simulado_prova",
    difficulty: "difícil",
    question: "Analise: I. IHC enfatiza apenas algoritmos internos. II. Ergonomia em IHC orienta o design da interface. III. Baixa fidelidade busca precisão gráfica e desempenho técnico. IV. Ensaio observa usuários reais em tarefas. Está correto o que se afirma em:",
    options: [
      "I e III, apenas",
      "I, II e IV, apenas",
      "II e III, apenas",
      "II e IV, apenas"
    ],
    answer: 3,
    explanation: "II e IV estão corretas; IHC observa fronteiras, e baixa fidelidade prioriza colaboração e retorno rápido."
  },
  {
    id: "eu-100",
    subject: "Engenharia de Usabilidade",
    biome: "Planície das Interfaces",
    topic: "Caso final de engenharia de usabilidade",
    type: "simulado_prova",
    difficulty: "média",
    question: "Uma equipe define usuários, objetivos e contexto; mede conclusão, esforço e satisfação; observa pessoas reais em tarefas; e consulta diretrizes de conteúdo acessível. Qual análise está correta?",
    options: [
      "O plano aplica a ISO 9241-11, ensaio de interação e WCAG",
      "O plano trata apenas de lógica interna e barreiras urbanísticas",
      "O plano substitui usabilidade por brainstorming e ATAG",
      "O plano mede somente eficiência e ignora acessibilidade"
    ],
    answer: 0,
    explanation: "O caso reúne avaliação completa de usabilidade, teste com usuários e diretrizes WCAG."
  }
];

if (typeof window !== "undefined") {
  window.questions = questions;
}
