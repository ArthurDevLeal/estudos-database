const quizzes = [
  {
    "id": "sgbd",
    "title": "Banco de dados e SGBD",
    "sections": [
      "conceito-de-banco-de-dados",
      "sgbd-sistema-gerenciador-de-banco-de-dados",
      "aplicacoes-com-e-sem-sgbd",
      "aplicacoes-com-e-sem-sgbd",
      "vantagens-de-um-sgbd",
      "vantagens-de-um-sgbd",
      "vantagens-de-um-sgbd",
      "vantagens-de-um-sgbd",
      "sgbd-sistema-gerenciador-de-banco-de-dados",
      "vantagens-de-um-sgbd",
      "usuarios-de-um-sgbd",
      "vantagens-de-um-sgbd"
    ],
    "questions": [
      [
        "Para que serve um banco de dados?",
        "Armazenar informações para recuperá-las depois.",
        "Desenhar diagramas de classes.",
        "Definir quem desenvolve a aplicação.",
        "O banco reúne dados do mundo real para consultas e operações futuras."
      ],
      [
        "Qual é a função do SGBD?",
        "Gerenciar o acesso e as operações sobre os dados",
        "Criar os dados do mundo real",
        "Definir sozinho as regras do negócio",
        "O gerenciador oferece mecanismos para manipular e consultar o banco."
      ],
      [
        "Dois programas precisam consultar o mesmo cadastro. O que o SGBD pode assumir?",
        "A execução das consultas sobre os dados compartilhados.",
        "A criação das telas dos dois programas.",
        "A escolha das informações relevantes para o negócio.",
        "Os programas podem solicitar operações ao mesmo gerenciador, sem implementar cada mecanismo de busca."
      ],
      [
        "Sem SGBD, quem implementa a busca em arquivos próprios?",
        "A aplicação ou suas bibliotecas",
        "O usuário final a cada consulta",
        "O diagrama ER",
        "A aplicação assume o controle que delegaria ao gerenciador."
      ],
      [
        "Após uma falha no disco, qual recurso permite recuperar registros perdidos?",
        "Uma cópia de segurança recuperável",
        "Um filtro de pesquisa",
        "Uma lista de usuários",
        "Uma cópia preservada permite restaurar um estado anterior."
      ],
      [
        "A pesquisa de um produto percorre manualmente todos os arquivos. Qual vantagem do SGBD é mais relevante?",
        "Eficiência nas consultas",
        "Controle de usuários",
        "Modelagem conceitual",
        "O gerenciador fornece mecanismos próprios de busca."
      ],
      [
        "Um aluno tem endereços diferentes em três cadastros duplicados. Qual medida trata a causa da divergência?",
        "Manter um cadastro de referência compartilhado pelos três sistemas.",
        "Fazer backup diário dos três cadastros.",
        "Acelerar a consulta de cada cadastro.",
        "Controlar a redundância reduz as cópias que precisam ser atualizadas juntas. Um backup preservaria inclusive as divergências."
      ],
      [
        "Um sistema tem backup diário às 20h. Sem outro registro, o que pode ser garantido após falha às 22h se a cópia das 20h está íntegra?",
        "Recuperar o estado das 20h",
        "Recuperar todas as mudanças até 22h",
        "Recuperar somente os dados anteriores às 18h",
        "A cópia não contém as duas horas posteriores de alterações."
      ],
      [
        "Duas aplicações calculam o saldo de formas incompatíveis usando os mesmos lançamentos. Como reduzir a divergência na origem?",
        "Compartilhar a mesma regra de cálculo em uma consulta comum",
        "Duplicar os lançamentos para cada aplicação",
        "Aumentar a frequência dos backups",
        "Uma fonte de dados única ainda admite cálculos diferentes. Uma regra compartilhada resolve essa diferença."
      ],
      [
        "Uma empresa centralizou dados, mas cada filial ainda cadastra o mesmo cliente com código próprio. O que falta para reduzir duplicações?",
        "Definir um identificador comum e verificar sua unicidade",
        "Criar mais cópias por filial",
        "Apenas acelerar as consultas",
        "Centralizar o armazenamento não resolve a identificação de um mesmo cliente."
      ],
      [
        "Quem deve administrar as permissões do SGBD quando uma equipe muda de função?",
        "DBA",
        "Cada usuário final por conta própria",
        "O fornecedor dos dados",
        "A administração de acesso faz parte da gestão do banco."
      ],
      [
        "Todos podem consultar preços, mas somente compras pode alterá-los. Qual solução aplica a regra a dois aplicativos?",
        "Permissões de leitura e escrita por perfil no SGBD",
        "Ocultar o botão em um aplicativo",
        "Restaurar os preços diariamente",
        "O controle central vale para os dois caminhos de acesso."
      ]
    ]
  },
  {
    "id": "gestao",
    "title": "Usuários e integridade",
    "sections": [
      "usuarios-de-um-sgbd",
      "usuarios-de-um-sgbd",
      "vantagens-de-um-sgbd",
      "usuarios-de-um-sgbd",
      "usuarios-de-um-sgbd",
      "vantagens-de-um-sgbd",
      "vantagens-de-um-sgbd",
      "vantagens-de-um-sgbd",
      "vantagens-de-um-sgbd",
      "vantagens-de-um-sgbd",
      "modelo-de-dados",
      "modelo-de-dados"
    ],
    "questions": [
      [
        "Quem administra o banco de dados?",
        "DBA.",
        "Usuário final.",
        "Projetista de interfaces.",
        "DBA é a sigla de Database Administrator."
      ],
      [
        "Quem utiliza o sistema para fazer uma matrícula?",
        "Usuário final",
        "Projetista do banco",
        "Administrador do banco",
        "O usuário final opera funcionalidades prontas."
      ],
      [
        "O professor pode lançar notas e o aluno só pode consultá-las. Qual recurso atende a essa regra?",
        "Controle de acesso.",
        "Controle de redundância.",
        "Recuperação de dados.",
        "As permissões determinam quais operações cada usuário pode realizar."
      ],
      [
        "Quem desenha a estrutura de entidades antes da implementação?",
        "Projetista de dados",
        "Usuário que consulta o relatório",
        "Operador de backup",
        "O projetista define como o domínio será representado."
      ],
      [
        "Quem desenvolve o programa que consulta o banco?",
        "Analistas e programadores",
        "Somente usuários finais",
        "O próprio cadastro de usuários",
        "Essa equipe implementa a interação do programa com o SGBD."
      ],
      [
        "Um aluno consegue ver notas de colegas sem autorização. Qual controle falhou?",
        "Acesso aos registros",
        "Recuperação de backup",
        "Redução de redundância",
        "O problema é quem pode consultar cada registro."
      ],
      [
        "Uma pessoa autorizada a excluir cursos tenta apagar um curso com matrículas ativas. A regra vale para todos. O que deve bloquear a exclusão?",
        "Uma restrição de integridade que considere as matrículas.",
        "A remoção da permissão de excluir qualquer curso.",
        "Uma cópia das matrículas antes da exclusão.",
        "A operação depende do estado dos dados. Uma permissão geral impediria também as exclusões válidas."
      ],
      [
        "Uma nota deve ficar entre 0 e 10, mesmo em importações. Onde colocar a defesa comum a todos os caminhos?",
        "Restrição de integridade no banco",
        "Validação apenas no formulário",
        "Instrução no manual da turma",
        "O banco recebe tanto o formulário quanto as importações."
      ],
      [
        "Um operador autorizado apagou dados válidos por engano. Qual recurso permite voltar a um estado anterior?",
        "Restauração de uma cópia íntegra anterior",
        "Revogação posterior da permissão",
        "Criação de um índice",
        "Revogar a permissão pode prevenir novos erros, mas recuperar o estado exige uma fonte dos dados anteriores."
      ],
      [
        "Todos podem registrar pedidos, mas nenhum pedido pode citar cliente inexistente. Quais mecanismos se complementam?",
        "Permissão de inclusão e integridade da referência",
        "Duas permissões de leitura",
        "Backup e busca rápida",
        "A permissão controla o autor da ação. A restrição controla o conteúdo aceito."
      ],
      [
        "O projetista discute com usuários quais entidades existem, sem escolher tabelas. Em que nível trabalha?",
        "Conceitual",
        "Físico",
        "Organização em disco",
        "O modelo de alto nível representa o domínio na linguagem dos usuários."
      ],
      [
        "Um DBA reorganiza arquivos para acelerar consultas sem mudar o cadastro visto pela equipe. Qual nível foi alterado?",
        "Baixo nível",
        "Conceitual",
        "Regras de negócio",
        "A organização física pode mudar sem alterar os conceitos do usuário."
      ]
    ]
  },
  {
    "id": "modelos",
    "title": "Abstração e modelos",
    "sections": [
      "modelo-de-dados",
      "modelo-de-dados",
      "abstracao-de-dados",
      "abstracao-de-dados",
      "modelo-de-dados",
      "abstracao-de-dados",
      "modelo-de-dados",
      "abstracao-de-dados",
      "modelo-de-dados",
      "abstracao-de-dados",
      "linguagens",
      "esquemas-instancias-e-estado-do-banco-de-dados"
    ],
    "questions": [
      [
        "Qual modelo mostra entidades e relacionamentos próximos da linguagem do usuário?",
        "Modelo de alto nível.",
        "Modelo físico de baixo nível.",
        "Estado atual do banco.",
        "O MER descreve conceitos do domínio antes de definir como serão armazenados."
      ],
      [
        "Qual modelo representa dados por tabelas?",
        "Relacional",
        "Diagrama de casos de uso",
        "Modelo físico de arquivos",
        "O modelo relacional é um modelo de representação."
      ],
      [
        "Uma clínica registra nome e contato do paciente e dispensa detalhes irrelevantes para o atendimento. Qual princípio aplicou?",
        "Abstração de dados.",
        "Recuperação de dados.",
        "Controle de acesso.",
        "Abstrair é selecionar as características necessárias para representar algo no contexto escolhido."
      ],
      [
        "Desenhar Aluno, Curso e Matrícula antes de escolher o SGBD corresponde a qual etapa?",
        "Modelagem conceitual",
        "Restauração de dados",
        "Organização física",
        "O desenho identifica conceitos e associações."
      ],
      [
        "Qual decisão está mais ligada ao baixo nível?",
        "Como ordenar registros no armazenamento",
        "Se alunos podem cursar disciplinas",
        "O que significa matrícula",
        "A ordenação física depende da implementação."
      ],
      [
        "Uma turma é representada por código e horário. A cor da sala foi omitida. Quando isso é adequado?",
        "Quando a cor é irrelevante para o sistema",
        "Quando a cor é um dado obrigatório",
        "Quando toda turma precisa ser identificada pela cor",
        "A abstração depende dos requisitos de uso."
      ],
      [
        "A equipe desenhou o MER, traduziu-o para tabelas e escolheu a organização física dos registros. Qual é a sequência dos modelos?",
        "Alto nível → representação → baixo nível.",
        "Representação → baixo nível → alto nível.",
        "Alto nível → baixo nível → representação.",
        "O MER é conceitual, as tabelas expressam o modelo relacional e a organização física depende do armazenamento."
      ],
      [
        "Uma biblioteca precisa distinguir exemplares do mesmo título para empréstimos. Qual abstração preserva essa diferença?",
        "Separar obra e exemplar identificado",
        "Registrar apenas o título da obra",
        "Salvar apenas a contagem de cópias",
        "A contagem não informa qual exemplar foi emprestado."
      ],
      [
        "O armazenamento mudou de organização, mas entidades e tabelas são idênticas. O que se pode concluir?",
        "A implementação física mudou sem exigir outro modelo conceitual",
        "As relações do domínio mudaram obrigatoriamente",
        "Todos os dados foram alterados",
        "As mesmas estruturas lógicas podem ter organizações físicas distintas."
      ],
      [
        "Uma loja passa a admitir vários endereços por cliente. Onde discutir primeiro essa nova regra?",
        "No modelo conceitual, antes de decidir a representação",
        "Apenas na ordenação em disco",
        "Somente na rotina de backup",
        "A quantidade de endereços permitida é uma regra do domínio."
      ],
      [
        "Uma entidade do MER virou uma nova tabela. Que categoria de linguagem cria essa estrutura?",
        "DDL",
        "DML",
        "Linguagem de consulta do usuário final",
        "Criar a estrutura concreta define o esquema."
      ],
      [
        "O modelo de um curso é o mesmo em dois campi, mas os alunos são diferentes. O que distingue os bancos?",
        "As instâncias",
        "Obrigatoriamente os esquemas",
        "A definição de curso",
        "O mesmo esquema admite conjuntos diferentes de registros."
      ]
    ]
  },
  {
    "id": "esquema",
    "title": "Esquema, DDL e DML",
    "sections": [
      "linguagens",
      "linguagens",
      "esquemas-instancias-e-estado-do-banco-de-dados",
      "esquemas-instancias-e-estado-do-banco-de-dados",
      "linguagens",
      "linguagens",
      "linguagens",
      "esquemas-instancias-e-estado-do-banco-de-dados",
      "linguagens",
      "esquemas-instancias-e-estado-do-banco-de-dados",
      "chaves",
      "chaves"
    ],
    "questions": [
      [
        "Qual linguagem define a estrutura do banco?",
        "DDL.",
        "DML.",
        "MER.",
        "A DDL define o esquema. A DML manipula os dados."
      ],
      [
        "Qual linguagem manipula os registros?",
        "DML",
        "DDL",
        "MER",
        "A DML opera sobre dados armazenados."
      ],
      [
        "O salário de Ana mudou de 5.500 para 6.000. O que mudou no banco?",
        "A instância, por uma operação de DML.",
        "O esquema, por uma operação de DDL.",
        "O tipo do atributo salário.",
        "O valor de um registro mudou. A estrutura que admite esse valor continua a mesma."
      ],
      [
        "Uma tabela vazia já tem colunas definidas. O que existe?",
        "Esquema definido e instância vazia",
        "Somente registros, sem esquema",
        "Nenhuma estrutura definida",
        "A definição de colunas independe da quantidade de linhas."
      ],
      [
        "Cadastrar um novo funcionário em uma estrutura pronta é qual operação?",
        "DML",
        "DDL",
        "Redefinição de entidade",
        "Inserir uma ocorrência modifica o conteúdo."
      ],
      [
        "Qual mudança exige DDL?",
        "Adicionar a coluna telefone",
        "Corrigir o telefone de Ana",
        "Excluir o registro de Jorge",
        "Uma coluna nova altera a definição da tabela."
      ],
      [
        "Uma equipe cria o campo matrícula, preenche os registros e exige que a matrícula seja única. Qual sequência classifica as três operações?",
        "DDL → DML → DDL.",
        "DML → DDL → DML.",
        "DDL → DML → DML.",
        "Criar o campo e definir uma restrição alteram o esquema. Preencher os registros altera os dados."
      ],
      [
        "Todas as linhas foram removidas por exclusão de registros. A tabela foi mantida. O que ocorreu?",
        "O esquema foi preservado e a instância ficou vazia",
        "A tabela deixou de existir",
        "As colunas foram removidas",
        "Excluir registros é diferente de remover a estrutura."
      ],
      [
        "Uma coluna foi renomeada, mantendo os valores. É possível afirmar que o esquema é idêntico?",
        "Não, o nome da coluna faz parte da definição",
        "Sim, pois a quantidade de linhas é igual",
        "Sim, pois nenhum valor mudou",
        "Uma mudança estrutural pode preservar todos os valores."
      ],
      [
        "Dois bancos têm tabelas de mesmo nome e o mesmo número de linhas. Isso prova que têm o mesmo esquema e conteúdo?",
        "Não, é preciso comparar definições e valores",
        "Sim, o nome determina as colunas",
        "Sim, a contagem determina a instância",
        "Nem as colunas nem os valores são identificados apenas pelo nome e pela contagem."
      ],
      [
        "Antes de tornar um campo obrigatório e único, foram encontrados códigos repetidos. Qual ordem é adequada?",
        "Corrigir os registros por DML e aplicar a restrição por DDL",
        "Aplicar a unicidade e manter as duplicatas",
        "Remover a coluna e usar nomes repetidos",
        "Os dados existentes precisam satisfazer a restrição da chave."
      ],
      [
        "Em uma tabela vazia a matrícula foi declarada chave. O que essa declaração garante para futuras inclusões?",
        "Cada matrícula deve identificar uma ocorrência distinta",
        "Apenas a primeira linha será aceita",
        "Nomes iguais serão proibidos",
        "A regra está no esquema e vale para as futuras instâncias."
      ]
    ]
  },
  {
    "id": "entidades",
    "title": "Entidades e chaves",
    "sections": [
      "entidades",
      "chaves",
      "chaves",
      "instancia-e-esquema",
      "chaves",
      "entidades",
      "entidades",
      "chaves",
      "chaves",
      "entidades",
      "tipos-de-atributos",
      "chaves"
    ],
    "questions": [
      [
        "No cadastro de uma empresa, o que representa Funcionário, descrito por nome e salário?",
        "Um tipo de entidade.",
        "Um atributo derivado.",
        "Um relacionamento.",
        "Funcionário representa os objetos descritos pelos atributos nome e salário."
      ],
      [
        "O que uma chave identifica?",
        "Uma ocorrência da entidade",
        "A quantidade de atributos",
        "O tipo de diagrama",
        "A chave distingue cada ocorrência das demais."
      ],
      [
        "Dois funcionários têm o mesmo nome. Qual atributo pode identificá-los individualmente?",
        "Um código exclusivo para cada funcionário.",
        "O nome completo repetido.",
        "O departamento onde trabalham juntos.",
        "Uma chave precisa distinguir cada ocorrência, mesmo quando outras propriedades coincidem."
      ],
      [
        "Na analogia com POO, o funcionário Jorge corresponde a quê?",
        "Uma instância",
        "Uma classe inteira",
        "Uma definição de esquema",
        "Jorge é uma ocorrência concreta do tipo Funcionário."
      ],
      [
        "Um departamento possui número exclusivo e nome repetível. Qual é a chave mais adequada?",
        "Número",
        "Nome",
        "Quantidade de empregados",
        "A regra de exclusividade garante a distinção entre departamentos."
      ],
      [
        "Um produto possui preço e descrição. Qual elemento é a entidade?",
        "Produto",
        "Preço",
        "Descrição",
        "Preço e descrição são propriedades do produto."
      ],
      [
        "Cada pedido tem itens numerados a partir de 1. Um item só existe dentro do seu pedido. Como identificar um item entre todos os pedidos?",
        "Combinar o identificador do pedido e o número do item.",
        "Usar somente o número do item.",
        "Usar somente o identificador do pedido.",
        "O número se repete entre pedidos e cada pedido possui vários itens. A combinação identifica a ocorrência dependente."
      ],
      [
        "O código do funcionário só é exclusivo dentro de cada empresa. Qual combinação identifica o funcionário em um cadastro de várias empresas?",
        "Identificador da empresa e código do funcionário",
        "Código do funcionário sozinho",
        "Nome da empresa sozinho",
        "A empresa delimita o espaço em que o código é único."
      ],
      [
        "Hoje todos os nomes são diferentes, mas o sistema aceita homônimos. O nome é uma chave confiável?",
        "Não, a regra permite repetição futura",
        "Sim, os dados atuais bastam",
        "Sim, se os nomes estiverem ordenados",
        "Uma chave precisa continuar única em todas as instâncias permitidas."
      ],
      [
        "Um dependente tem número sequencial por titular. Dois titulares têm um dependente número 1. Existe conflito?",
        "Não, se a chave combinar titular e sequência",
        "Sim, números locais precisam ser globais",
        "Sim, titulares distintos não podem ter dependentes",
        "A identificação da entidade fraca inclui o contexto de seu titular."
      ],
      [
        "Uma pessoa tem vários telefones e um código exclusivo. Qual escolha evita depender de um atributo multivalorado para identificá-la?",
        "Usar o código como chave",
        "Usar o primeiro telefone listado",
        "Usar a quantidade de telefones",
        "O código identifica a pessoa independentemente dos telefones."
      ],
      [
        "Um identificador é formado por campus e matrícula local. Cada parte pode se repetir isoladamente. Onde exigir unicidade?",
        "No par campus e matrícula",
        "Somente no campus",
        "Somente na matrícula local",
        "A identificação composta depende da combinação completa."
      ]
    ]
  },
  {
    "id": "atributos",
    "title": "Tipos de atributos",
    "sections": [
      "tipos-de-atributos",
      "tipos-de-atributos",
      "tipos-de-atributos",
      "tipos-de-atributos",
      "tipos-de-atributos",
      "tipos-de-atributos",
      "tipos-de-atributos",
      "tipos-de-atributos",
      "tipos-de-atributos",
      "tipos-de-atributos",
      "relacionamento-com-atributos",
      "cardinalidade"
    ],
    "questions": [
      [
        "Um funcionário pode cadastrar vários telefones. Como classificar telefone?",
        "Multivalorado.",
        "Univalorado.",
        "Derivado.",
        "Uma única entidade pode ter vários valores para esse atributo."
      ],
      [
        "Qual atributo guarda apenas um valor por ocorrência?",
        "Univalorado",
        "Multivalorado",
        "Recursivo",
        "A quantidade permitida é um valor por ocorrência."
      ],
      [
        "O sistema guarda a data de nascimento e calcula a idade ao abrir a ficha. Como classificar a idade?",
        "Derivada.",
        "Chave da entidade.",
        "Multivalorada.",
        "A idade resulta da data de nascimento e da data de consulta."
      ],
      [
        "Nome separado em prenome e sobrenome é qual tipo de atributo quanto à estrutura?",
        "Composto",
        "Simples",
        "Necessariamente derivado",
        "Ele tem partes significativas no modelo."
      ],
      [
        "A data de nascimento é registrada diretamente. Como classificá-la quanto à origem?",
        "Armazenada",
        "Derivada da idade a cada acesso",
        "Recursiva",
        "O valor é persistido diretamente no cadastro."
      ],
      [
        "Um funcionário tem um único endereço dividido em partes. Como classificá-lo?",
        "Composto e univalorado",
        "Simples e multivalorado",
        "Composto e multivalorado",
        "Estrutura interna e quantidade são critérios independentes."
      ],
      [
        "Uma pessoa pode informar vários endereços, cada um dividido em rua, bairro e cidade. Como classificar endereço?",
        "Composto e multivalorado.",
        "Simples e multivalorado.",
        "Composto e univalorado.",
        "As partes internas tornam o endereço composto. A quantidade permitida por pessoa o torna multivalorado."
      ],
      [
        "A idade é gravada uma vez e nunca recalculada. Qual problema surge mesmo com o nascimento correto?",
        "A idade fica desatualizada após aniversários",
        "A data de nascimento muda sozinha",
        "A entidade deixa de ter chave",
        "O valor derivado depende também da data de referência."
      ],
      [
        "Um campo contém vários e-mails separados por vírgulas. O que a regra de negócio revela apesar do campo único?",
        "O atributo é multivalorado no nível conceitual",
        "O atributo é obrigatoriamente simples e único",
        "Cada e-mail é um relacionamento recursivo",
        "O formato de armazenamento não determina quantos valores o conceito admite."
      ],
      [
        "Um sistema guarda apenas o ano de nascimento. É possível calcular a idade exata em qualquer dia do ano?",
        "Não, falta saber se o aniversário já passou",
        "Sim, basta subtrair os anos",
        "Sim, se o ano tiver 365 dias",
        "Pessoas nascidas no mesmo ano podem ter idades diferentes no mesmo dia."
      ],
      [
        "Um projeto tem vários funcionários e um funcionário participa de vários projetos. Onde registrar as horas de cada pessoa em cada projeto?",
        "Na associação entre ambos",
        "Como valor único do projeto",
        "Como valor único da pessoa",
        "O valor depende das duas ocorrências relacionadas."
      ],
      [
        "Um departamento tem vários prédios, e cada prédio pode receber vários departamentos. É preciso registrar a área ocupada por cada par. Como modelar?",
        "Relação M:N com atributo área",
        "Um único atributo área no prédio",
        "Uma única área por departamento",
        "A área específica varia conforme o par de entidades."
      ]
    ]
  },
  {
    "id": "cardinalidade",
    "title": "Relacionamentos e cardinalidade",
    "sections": [
      "cardinalidade",
      "cardinalidade",
      "cardinalidade",
      "cardinalidade",
      "cardinalidade",
      "relacionamento-recursivo",
      "relacionamento-recursivo",
      "cardinalidade",
      "relacionamento-recursivo",
      "cardinalidade",
      "restricao-de-participacao",
      "relacionamento-com-atributos"
    ],
    "questions": [
      [
        "O que a cardinalidade máxima indica?",
        "Quantas associações uma ocorrência pode ter, no máximo.",
        "Quantos atributos formam uma entidade.",
        "Quantos registros já existem no banco.",
        "A cardinalidade máxima expressa um limite da regra de negócio."
      ],
      [
        "Qual notação indica muitos para muitos?",
        "M:N",
        "1:N",
        "1:1",
        "Os dois lados permitem múltiplas associações."
      ],
      [
        "Um departamento pode ter muitos funcionários. Cada funcionário pertence a um único departamento. Qual é a cardinalidade de Departamento para Funcionário?",
        "1:N.",
        "M:N.",
        "1:1.",
        "Um único departamento pode aparecer associado a vários funcionários, mas cada funcionário aponta para um departamento."
      ],
      [
        "Cada veículo tem no máximo uma vaga e cada vaga recebe no máximo um veículo. Qual é a cardinalidade máxima?",
        "1:1",
        "1:N",
        "M:N",
        "O limite é um nos dois sentidos."
      ],
      [
        "Uma disciplina admite vários alunos e cada aluno cursa várias disciplinas. Qual é a relação?",
        "M:N",
        "1:1",
        "1:N",
        "A pluralidade existe nos dois sentidos."
      ],
      [
        "Dois funcionários da mesma empresa se supervisionam no modelo. O que torna a relação recursiva?",
        "Os dois papéis pertencem ao tipo Funcionário",
        "As duas pessoas têm o mesmo nome",
        "O número de participantes é par",
        "Uma relação recursiva liga ocorrências do mesmo tipo de entidade."
      ],
      [
        "Um funcionário pode supervisionar vários colegas e ter no máximo um supervisor. Como representar essa regra?",
        "Relacionamento recursivo 1:N com os papéis supervisor e supervisionado.",
        "Relacionamento recursivo M:N porque todos são funcionários.",
        "Relacionamento 1:1 porque cada funcionário tem no máximo um supervisor.",
        "O mesmo tipo de entidade participa em dois papéis. O limite de um supervisor vale de um lado e o de vários colegas vale do outro."
      ],
      [
        "Hoje cada professor orienta um aluno. A regra permite muitos alunos por professor e um orientador por aluno. Qual é o máximo de Professor para Aluno?",
        "1:N",
        "1:1",
        "M:N",
        "O limite vem da regra permitida, mesmo quando a amostra atual parece um para um."
      ],
      [
        "Uma pessoa pode indicar várias pessoas e também receber indicações de várias pessoas. Qual modelo é adequado?",
        "Recursivo M:N",
        "Recursivo 1:N",
        "Duas entidades distintas obrigatórias",
        "O tipo Pessoa aparece nos dois papéis, ambos com multiplicidade máxima de muitos."
      ],
      [
        "Uma turma admite muitos estudantes. Cada estudante pode estar em uma turma por semestre e mudar no semestre seguinte. Considerando todo o histórico, qual relação é possível entre estudante e turma?",
        "M:N ao longo do tempo",
        "1:1 em todo o histórico",
        "Uma turma por estudante durante toda a vida",
        "O limite de uma turma se aplica a um semestre. O histórico permite várias de ambos os lados."
      ],
      [
        "Cada empregado deve pertencer a exatamente um setor. Um setor pode estar vazio. Qual é o mínimo de empregados por setor?",
        "Zero",
        "Um",
        "Dois",
        "A obrigatoriedade do empregado não obriga o setor a ter empregados."
      ],
      [
        "Um projeto pode existir sem alocação. Quando houver participação, é preciso guardar as horas por pessoa. Qual combinação atende?",
        "Participação opcional do projeto e horas na relação",
        "Participação obrigatória do projeto e horas na pessoa",
        "Participação obrigatória e horas no projeto",
        "O mínimo é zero para o projeto e as horas dependem da associação."
      ]
    ]
  },
  {
    "id": "participacao",
    "title": "Participação e atributos da relação",
    "sections": [
      "restricao-de-participacao",
      "restricao-de-participacao",
      "relacionamento-com-atributos",
      "restricao-de-participacao",
      "restricao-de-participacao",
      "relacionamento-com-atributos",
      "relacionamento-com-atributos",
      "restricao-de-participacao",
      "relacionamento-com-atributos",
      "relacionamento-com-atributos",
      "vantagens-de-um-sgbd",
      "sgbd-sistema-gerenciador-de-banco-de-dados"
    ],
    "questions": [
      [
        "Todo funcionário precisa trabalhar em um departamento. Como é a participação de Funcionário nessa relação?",
        "Obrigatória.",
        "Opcional.",
        "Recursiva.",
        "A regra exige pelo menos uma associação para cada funcionário."
      ],
      [
        "Que participação admite nenhuma associação?",
        "Opcional",
        "Obrigatória",
        "Composta",
        "Uma participação opcional permite mínimo zero."
      ],
      [
        "Um gerente pode assumir vários departamentos em datas diferentes. Onde registrar o início de cada gestão?",
        "No relacionamento entre gerente e departamento.",
        "Em uma única data na ficha do gerente.",
        "Na data de criação do departamento.",
        "A data descreve uma gestão específica, formada pelo gerente e pelo departamento."
      ],
      [
        "Uma configuração só existe vinculada a uma conta. Que participação a configuração tem nessa relação?",
        "Obrigatória",
        "Opcional",
        "Indeterminada pelo enunciado",
        "Cada configuração exige uma conta associada."
      ],
      [
        "Um departamento pode ser criado antes de ter gerente. Qual o mínimo de gerentes na criação?",
        "Zero",
        "Um",
        "Dois",
        "A existência do departamento independe de um gerente nesse momento."
      ],
      [
        "A data de contratação vale para o funcionário em toda a empresa, independentemente de projetos. Onde guardá-la se há uma única contratação por funcionário?",
        "Em Funcionário",
        "Na participação em cada projeto",
        "Em Projeto",
        "A contratação depende apenas do funcionário nesse contexto."
      ],
      [
        "Funcionários podem trabalhar em vários projetos, e cada projeto reúne vários funcionários. Como guardar as horas individuais de cada projeto?",
        "Relacionamento M:N com horas em cada associação.",
        "Relacionamento 1:N com horas em cada projeto.",
        "Relacionamento M:N com um único total por funcionário.",
        "O par funcionário e projeto determina as horas. Um total isolado perde a divisão do trabalho entre projetos."
      ],
      [
        "A conta admite no máximo uma configuração e pode existir sem ela. Toda configuração pertence a uma única conta. Quais são os limites?",
        "Conta com 0 a 1 configuração e configuração com 1 conta",
        "Conta com 1 configuração e configuração com 0 a 1 conta",
        "Ambos os lados obrigatoriamente com 1",
        "Os máximos são iguais, mas os mínimos são diferentes."
      ],
      [
        "Uma pessoa pode gerenciar o mesmo setor em períodos separados. O par pessoa e setor basta para distinguir gestões históricas?",
        "Não, é preciso distinguir também cada período",
        "Sim, o setor já separa os períodos",
        "Sim, basta guardar o último início",
        "O par se repete. Uma data inicial distinta por gestão pode diferenciar as ocorrências."
      ],
      [
        "Um funcionário trabalha 10 horas em A e 15 em B. Outro trabalha 5 em A. O que se perde ao guardar só os totais por projeto?",
        "A distribuição de horas por funcionário",
        "O total geral de horas",
        "O total de horas de A",
        "O total de A é 15, mas não informa quanto veio de cada funcionário."
      ],
      [
        "Duas aplicações inserem configurações. Uma aceita salvar sem conta, embora a conta seja obrigatória. Qual solução comum protege o banco?",
        "Exigir no SGBD uma referência obrigatória a uma conta existente",
        "Validar apenas a interface mais usada",
        "Fazer backup após cada inclusão",
        "Uma restrição central impede registros sem a associação exigida por qualquer caminho."
      ],
      [
        "Uma aplicação grava horas por projeto e outra guarda cópias independentes dos mesmos lançamentos. Como evitar divergências mantendo o detalhamento?",
        "Usar lançamentos compartilhados por funcionário e projeto e calcular totais em consultas",
        "Manter apenas totais por funcionário",
        "Duplicar os totais em mais um cadastro",
        "O SGBD pode consultar a mesma fonte de associações para gerar diferentes totais sem duplicar os dados."
      ]
    ]
  }
];
