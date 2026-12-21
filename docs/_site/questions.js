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
      {
        "prompt": "Para que serve um banco de dados?",
        "answer": "Armazenar informações para recuperá-las depois.",
        "choices": [
          "Armazenar informações para recuperá-las depois.",
          "Desenhar diagramas de classes.",
          "Definir quem desenvolve a aplicação.",
          "Executar a interface gráfica.",
          "Substituir o sistema operacional."
        ],
        "explanation": "O banco reúne dados do mundo real para consultas e operações futuras."
      },
      {
        "prompt": "Qual é a função do SGBD?",
        "answer": "Gerenciar o acesso e as operações sobre os dados.",
        "choices": [
          "Gerenciar o acesso e as operações sobre os dados.",
          "Criar os dados do mundo real.",
          "Definir sozinho as regras do negócio.",
          "Determinar os objetivos da empresa.",
          "Representar apenas o layout das telas."
        ],
        "explanation": "O gerenciador oferece mecanismos para manipular e consultar o banco."
      },
      {
        "prompt": "Dois programas precisam consultar o mesmo cadastro. O que o SGBD pode assumir?",
        "answer": "A execução das consultas sobre os dados compartilhados.",
        "choices": [
          "A execução das consultas sobre os dados compartilhados.",
          "A criação das telas dos dois programas.",
          "A escolha das informações relevantes para o negócio.",
          "A definição dos requisitos de cada programa.",
          "A escolha do conteúdo a cadastrar."
        ],
        "explanation": "Os programas podem solicitar operações ao mesmo gerenciador, sem implementar cada mecanismo de busca."
      },
      {
        "prompt": "Sem SGBD, quem implementa a busca em arquivos próprios?",
        "answer": "A aplicação ou suas bibliotecas.",
        "choices": [
          "A aplicação ou suas bibliotecas.",
          "O usuário final a cada consulta.",
          "O diagrama ER.",
          "Um modelo conceitual isolado.",
          "O arquivo de dados por si só."
        ],
        "explanation": "A aplicação assume o controle que delegaria ao gerenciador."
      },
      {
        "prompt": "Após uma falha no disco, qual recurso permite recuperar registros perdidos?",
        "answer": "Uma cópia de segurança recuperável.",
        "choices": [
          "Uma cópia de segurança recuperável.",
          "Um filtro de pesquisa.",
          "Uma lista de usuários.",
          "Uma chave primária.",
          "Uma permissão de leitura."
        ],
        "explanation": "Uma cópia preservada permite restaurar um estado anterior."
      },
      {
        "prompt": "A pesquisa de um produto percorre manualmente todos os arquivos. Qual vantagem do SGBD é mais relevante?",
        "answer": "Eficiência nas consultas",
        "choices": [],
        "explanation": "O gerenciador fornece mecanismos próprios de busca."
      },
      {
        "prompt": "Um aluno tem endereços diferentes em três cadastros duplicados. Qual medida trata a causa da divergência?",
        "answer": "Manter um cadastro de referência compartilhado pelos três sistemas.",
        "choices": [
          "Manter um cadastro de referência compartilhado pelos três sistemas.",
          "Fazer backup diário dos três cadastros.",
          "Acelerar a consulta de cada cadastro.",
          "Criar índices nos três cadastros.",
          "Restringir a leitura de um dos cadastros."
        ],
        "explanation": "Controlar a redundância reduz as cópias que precisam ser atualizadas juntas. Um backup preservaria inclusive as divergências."
      },
      {
        "prompt": "Um sistema tem backup diário às 20h. Sem outro registro, o que pode ser garantido após falha às 22h se a cópia das 20h está íntegra?",
        "answer": "Recuperar o estado das 20h.",
        "choices": [
          "Recuperar o estado das 20h.",
          "Recuperar todas as mudanças até 22h.",
          "Recuperar somente os dados anteriores às 18h.",
          "Recuperar apenas as mudanças após as 20h.",
          "Recuperar tudo, exceto a última transação."
        ],
        "explanation": "A cópia não contém as duas horas posteriores de alterações."
      },
      {
        "prompt": "Duas aplicações calculam o saldo de formas incompatíveis usando os mesmos lançamentos. Como reduzir a divergência na origem?",
        "answer": "Compartilhar a mesma regra de cálculo em uma consulta comum",
        "choices": [],
        "explanation": "Uma fonte de dados única ainda admite cálculos diferentes. Uma regra compartilhada resolve essa diferença."
      },
      {
        "prompt": "Uma empresa centralizou dados, mas cada filial ainda cadastra o mesmo cliente com código próprio. O que falta para reduzir duplicações?",
        "answer": "Definir um identificador comum e verificar sua unicidade",
        "choices": [],
        "explanation": "Centralizar o armazenamento não resolve a identificação de um mesmo cliente."
      },
      {
        "prompt": "Quem deve administrar as permissões do SGBD quando uma equipe muda de função?",
        "answer": "DBA.",
        "choices": [
          "DBA.",
          "Cada usuário final por conta própria.",
          "O fornecedor dos dados.",
          "O cliente que usa a aplicação.",
          "O responsável pelo design visual."
        ],
        "explanation": "A administração de acesso faz parte da gestão do banco."
      },
      {
        "prompt": "Dois aplicativos exibem preços. Todos podem consultar, mas só a equipe de compras pode alterar. Como garantir essa regra nos dois aplicativos?",
        "answer": "Permissões de leitura e escrita por perfil no SGBD",
        "choices": [],
        "explanation": "O controle central vale para os dois caminhos de acesso."
      }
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
      {
        "prompt": "Quem administra o banco de dados?",
        "answer": "DBA.",
        "choices": [
          "DBA.",
          "Usuário final.",
          "Projetista de interfaces.",
          "Analista de negócios.",
          "Usuário que emite relatórios."
        ],
        "explanation": "DBA é a sigla de Database Administrator."
      },
      {
        "prompt": "Quem utiliza o sistema para fazer uma matrícula?",
        "answer": "Usuário final.",
        "choices": [
          "Usuário final.",
          "Projetista do banco.",
          "Administrador do banco.",
          "Administrador de permissões.",
          "Projetista de esquemas."
        ],
        "explanation": "O usuário final opera funcionalidades prontas."
      },
      {
        "prompt": "O professor pode lançar notas e o aluno só pode consultá-las. Qual recurso atende a essa regra?",
        "answer": "Controle de acesso.",
        "choices": [
          "Controle de acesso.",
          "Controle de redundância.",
          "Recuperação de dados.",
          "Controle de concorrência.",
          "Organização física."
        ],
        "explanation": "As permissões determinam quais operações cada usuário pode realizar."
      },
      {
        "prompt": "Quem desenha a estrutura de entidades antes da implementação?",
        "answer": "Projetista de dados.",
        "choices": [
          "Projetista de dados.",
          "Usuário que consulta o relatório.",
          "Operador de backup.",
          "Equipe de atendimento ao cliente.",
          "Usuário que solicita a matrícula."
        ],
        "explanation": "O projetista define como o domínio será representado."
      },
      {
        "prompt": "Quem desenvolve o programa que consulta o banco?",
        "answer": "Analistas e programadores.",
        "choices": [
          "Analistas e programadores.",
          "Somente usuários finais.",
          "O próprio cadastro de usuários.",
          "Usuários que apenas consultam os dados.",
          "O mecanismo de recuperação."
        ],
        "explanation": "Essa equipe implementa a interação do programa com o SGBD."
      },
      {
        "prompt": "Um aluno consegue ver notas de colegas sem autorização. Qual controle falhou?",
        "answer": "Acesso aos registros",
        "choices": [],
        "explanation": "O problema é quem pode consultar cada registro."
      },
      {
        "prompt": "Uma pessoa autorizada a excluir cursos tenta apagar um curso com matrículas ativas. A regra vale para todos. O que deve bloquear a exclusão?",
        "answer": "Uma restrição de integridade que considere as matrículas.",
        "choices": [
          "Uma restrição de integridade que considere as matrículas.",
          "A remoção da permissão de excluir qualquer curso.",
          "Uma cópia das matrículas antes da exclusão.",
          "Um alerta opcional antes da exclusão.",
          "Uma verificação da identidade do operador."
        ],
        "explanation": "A operação depende do estado dos dados. Uma permissão geral impediria também as exclusões válidas."
      },
      {
        "prompt": "Uma nota deve ficar entre 0 e 10, mesmo em importações. Onde colocar a defesa comum a todos os caminhos?",
        "answer": "Restrição de integridade no banco.",
        "choices": [
          "Restrição de integridade no banco.",
          "Validação apenas no formulário.",
          "Instrução no manual da turma.",
          "Um relatório semanal de notas inválidas.",
          "Uma permissão geral de edição."
        ],
        "explanation": "O banco recebe tanto o formulário quanto as importações."
      },
      {
        "prompt": "Um operador autorizado apagou dados válidos por engano. Qual recurso permite voltar a um estado anterior?",
        "answer": "Restauração de uma cópia íntegra anterior",
        "choices": [],
        "explanation": "Revogar a permissão pode prevenir novos erros, mas recuperar o estado exige uma fonte dos dados anteriores."
      },
      {
        "prompt": "Todos podem registrar pedidos, mas nenhum pedido pode citar cliente inexistente. Quais mecanismos se complementam?",
        "answer": "Permissão de inclusão e integridade da referência",
        "choices": [],
        "explanation": "A permissão controla o autor da ação. A restrição controla o conteúdo aceito."
      },
      {
        "prompt": "O projetista discute com usuários quais entidades existem, sem escolher tabelas. Em que nível trabalha?",
        "answer": "Conceitual.",
        "choices": [
          "Conceitual.",
          "Físico.",
          "Organização em disco.",
          "Organização de índices.",
          "Implementação de arquivos."
        ],
        "explanation": "O modelo de alto nível representa o domínio na linguagem dos usuários."
      },
      {
        "prompt": "Um DBA reorganiza arquivos para acelerar consultas sem mudar o cadastro visto pela equipe. Qual nível foi alterado?",
        "answer": "Baixo nível",
        "choices": [],
        "explanation": "A organização física pode mudar sem alterar os conceitos do usuário."
      }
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
      {
        "prompt": "Qual modelo mostra entidades e relacionamentos próximos da linguagem do usuário?",
        "answer": "Modelo de alto nível.",
        "choices": [
          "Modelo de alto nível.",
          "Modelo físico de baixo nível.",
          "Estado atual do banco.",
          "Organização por blocos.",
          "Estrutura de índices."
        ],
        "explanation": "O MER descreve conceitos do domínio antes de definir como serão armazenados."
      },
      {
        "prompt": "Qual modelo representa dados por tabelas?",
        "answer": "Relacional.",
        "choices": [
          "Relacional.",
          "Diagrama de casos de uso.",
          "Modelo físico de arquivos.",
          "Modelo físico de páginas.",
          "Modelo conceitual de entidades."
        ],
        "explanation": "O modelo relacional é um modelo de representação."
      },
      {
        "prompt": "Uma clínica registra nome e contato do paciente e dispensa detalhes irrelevantes para o atendimento. Qual princípio aplicou?",
        "answer": "Abstração de dados.",
        "choices": [
          "Abstração de dados.",
          "Recuperação de dados.",
          "Controle de acesso.",
          "Controle de concorrência.",
          "Restrição de acesso."
        ],
        "explanation": "Abstrair é selecionar as características necessárias para representar algo no contexto escolhido."
      },
      {
        "prompt": "Desenhar Aluno, Curso e Matrícula antes de escolher o SGBD corresponde a qual etapa?",
        "answer": "Modelagem conceitual.",
        "choices": [
          "Modelagem conceitual.",
          "Restauração de dados.",
          "Organização física.",
          "Ajuste de desempenho.",
          "Manipulação de registros."
        ],
        "explanation": "O desenho identifica conceitos e associações."
      },
      {
        "prompt": "Qual decisão está mais ligada ao baixo nível?",
        "answer": "Como ordenar registros no armazenamento.",
        "choices": [
          "Como ordenar registros no armazenamento.",
          "Se alunos podem cursar disciplinas.",
          "O que significa matrícula.",
          "Quais campos são obrigatórios por regra de negócio.",
          "Quem pode incluir novas turmas."
        ],
        "explanation": "A ordenação física depende da implementação."
      },
      {
        "prompt": "Uma turma é representada por código e horário. A cor da sala foi omitida. Quando isso é adequado?",
        "answer": "Quando a cor é irrelevante para o sistema",
        "choices": [],
        "explanation": "A abstração depende dos requisitos de uso."
      },
      {
        "prompt": "A equipe desenhou o MER, traduziu-o para tabelas e escolheu a organização física dos registros. Qual é a sequência dos modelos?",
        "answer": "Alto nível → representação → baixo nível.",
        "choices": [
          "Alto nível → representação → baixo nível.",
          "Representação → baixo nível → alto nível.",
          "Alto nível → baixo nível → representação.",
          "Baixo nível → alto nível → representação.",
          "Representação → alto nível → baixo nível."
        ],
        "explanation": "O MER é conceitual, as tabelas expressam o modelo relacional e a organização física depende do armazenamento."
      },
      {
        "prompt": "Uma biblioteca precisa distinguir exemplares do mesmo título para empréstimos. Qual abstração preserva essa diferença?",
        "answer": "Separar obra e exemplar identificado.",
        "choices": [
          "Separar obra e exemplar identificado.",
          "Registrar apenas o título da obra.",
          "Salvar apenas a contagem de cópias.",
          "Salvar a quantidade de páginas de cada título.",
          "Associar empréstimos apenas ao autor."
        ],
        "explanation": "A contagem não informa qual exemplar foi emprestado."
      },
      {
        "prompt": "O armazenamento mudou de organização, mas entidades e tabelas são idênticas. O que se pode concluir?",
        "answer": "A implementação física mudou sem exigir outro modelo conceitual",
        "choices": [],
        "explanation": "As mesmas estruturas lógicas podem ter organizações físicas distintas."
      },
      {
        "prompt": "Uma loja passa a admitir vários endereços por cliente. Onde discutir primeiro essa nova regra?",
        "answer": "No modelo conceitual, antes de decidir a representação",
        "choices": [],
        "explanation": "A quantidade de endereços permitida é uma regra do domínio."
      },
      {
        "prompt": "Uma entidade do MER virou uma nova tabela. Que categoria de linguagem cria essa estrutura?",
        "answer": "DDL.",
        "choices": [
          "DDL.",
          "DML.",
          "Linguagem de consulta do usuário final.",
          "SGBD.",
          "MER."
        ],
        "explanation": "Criar a estrutura concreta define o esquema."
      },
      {
        "prompt": "O modelo de um curso é o mesmo em dois campi, mas os alunos são diferentes. O que distingue os bancos?",
        "answer": "As instâncias",
        "choices": [],
        "explanation": "O mesmo esquema admite conjuntos diferentes de registros."
      }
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
      {
        "prompt": "Qual linguagem define a estrutura do banco?",
        "answer": "DDL.",
        "choices": [
          "DDL.",
          "DML.",
          "MER.",
          "DML de atualização.",
          "Diagrama ER."
        ],
        "explanation": "A DDL define o esquema. A DML manipula os dados."
      },
      {
        "prompt": "Qual linguagem manipula os registros?",
        "answer": "DML.",
        "choices": [
          "DML.",
          "DDL.",
          "MER.",
          "DDL de criação.",
          "Diagrama de entidades."
        ],
        "explanation": "A DML opera sobre dados armazenados."
      },
      {
        "prompt": "O salário de Ana mudou de 5.500 para 6.000. O que mudou no banco?",
        "answer": "A instância, por uma operação de DML.",
        "choices": [
          "A instância, por uma operação de DML.",
          "O esquema, por uma operação de DDL.",
          "O tipo do atributo salário.",
          "A chave primária, por DDL.",
          "A estrutura da tabela, por DML."
        ],
        "explanation": "O valor de um registro mudou. A estrutura que admite esse valor continua a mesma."
      },
      {
        "prompt": "Uma tabela vazia já tem colunas definidas. O que existe?",
        "answer": "Esquema definido e instância vazia.",
        "choices": [
          "Esquema definido e instância vazia.",
          "Somente registros, sem esquema.",
          "Nenhuma estrutura definida.",
          "Dados obrigatoriamente preenchidos.",
          "Uma instância sem definição de colunas."
        ],
        "explanation": "A definição de colunas independe da quantidade de linhas."
      },
      {
        "prompt": "Cadastrar um novo funcionário em uma estrutura pronta é qual operação?",
        "answer": "DML.",
        "choices": [
          "DML.",
          "DDL.",
          "Redefinição de entidade.",
          "Uma alteração de tipo de coluna.",
          "Uma restrição de unicidade."
        ],
        "explanation": "Inserir uma ocorrência modifica o conteúdo."
      },
      {
        "prompt": "Dê um exemplo de mudança que exige DDL e explique por que ela não é DML.",
        "answer": "Adicionar a coluna telefone",
        "choices": [],
        "explanation": "Uma coluna nova altera a definição da tabela."
      },
      {
        "prompt": "Uma equipe cria o campo matrícula, preenche os registros e exige que a matrícula seja única. Qual sequência classifica as três operações?",
        "answer": "DDL → DML → DDL.",
        "choices": [
          "DDL → DML → DDL.",
          "DML → DDL → DML.",
          "DDL → DML → DML.",
          "DML → DML → DDL.",
          "DDL → DDL → DML."
        ],
        "explanation": "Criar o campo e definir uma restrição alteram o esquema. Preencher os registros altera os dados."
      },
      {
        "prompt": "Todas as linhas foram removidas por exclusão de registros. A tabela foi mantida. O que ocorreu?",
        "answer": "O esquema foi preservado e a instância ficou vazia.",
        "choices": [
          "O esquema foi preservado e a instância ficou vazia.",
          "A tabela deixou de existir.",
          "As colunas foram removidas.",
          "A estrutura precisa ser recriada para novas inserções.",
          "A chave deixou de fazer parte do esquema."
        ],
        "explanation": "Excluir registros é diferente de remover a estrutura."
      },
      {
        "prompt": "Uma coluna foi renomeada, mantendo os valores. É possível afirmar que o esquema é idêntico?",
        "answer": "Não, o nome da coluna faz parte da definição",
        "choices": [],
        "explanation": "Uma mudança estrutural pode preservar todos os valores."
      },
      {
        "prompt": "Dois bancos têm tabelas de mesmo nome e o mesmo número de linhas. Isso prova que têm o mesmo esquema e conteúdo?",
        "answer": "Não, é preciso comparar definições e valores",
        "choices": [],
        "explanation": "Nem as colunas nem os valores são identificados apenas pelo nome e pela contagem."
      },
      {
        "prompt": "Antes de tornar um campo obrigatório e único, foram encontrados códigos repetidos. Qual ordem é adequada?",
        "answer": "Corrigir os registros por DML e aplicar a restrição por DDL.",
        "choices": [
          "Corrigir os registros por DML e aplicar a restrição por DDL.",
          "Aplicar a unicidade e manter as duplicatas.",
          "Remover a coluna e usar nomes repetidos.",
          "Usar DDL para editar os valores duplicados.",
          "Alterar as permissões e manter as repetições."
        ],
        "explanation": "Os dados existentes precisam satisfazer a restrição da chave."
      },
      {
        "prompt": "Em uma tabela vazia a matrícula foi declarada chave. O que essa declaração garante para futuras inclusões?",
        "answer": "Cada matrícula deve identificar uma ocorrência distinta",
        "choices": [],
        "explanation": "A regra está no esquema e vale para as futuras instâncias."
      }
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
      {
        "prompt": "No cadastro de uma empresa, o que representa Funcionário, descrito por nome e salário?",
        "answer": "Um tipo de entidade.",
        "choices": [
          "Um tipo de entidade.",
          "Um atributo derivado.",
          "Um relacionamento.",
          "Uma propriedade do salário.",
          "Um valor da chave."
        ],
        "explanation": "Funcionário representa os objetos descritos pelos atributos nome e salário."
      },
      {
        "prompt": "O que uma chave identifica?",
        "answer": "Uma ocorrência da entidade.",
        "choices": [
          "Uma ocorrência da entidade.",
          "A quantidade de atributos.",
          "O tipo de diagrama.",
          "O total de registros.",
          "A estrutura física."
        ],
        "explanation": "A chave distingue cada ocorrência das demais."
      },
      {
        "prompt": "Dois funcionários têm o mesmo nome. Qual atributo pode identificá-los individualmente?",
        "answer": "Um código exclusivo para cada funcionário.",
        "choices": [
          "Um código exclusivo para cada funcionário.",
          "O nome completo repetido.",
          "O departamento onde trabalham juntos.",
          "O cargo que os dois ocupam.",
          "A data em que ambos foram admitidos."
        ],
        "explanation": "Uma chave precisa distinguir cada ocorrência, mesmo quando outras propriedades coincidem."
      },
      {
        "prompt": "Na analogia com POO, o funcionário Jorge corresponde a quê?",
        "answer": "Uma instância.",
        "choices": [
          "Uma instância.",
          "Uma classe inteira.",
          "Uma definição de esquema.",
          "Uma associação entre classes.",
          "Um atributo de salário."
        ],
        "explanation": "Jorge é uma ocorrência concreta do tipo Funcionário."
      },
      {
        "prompt": "Um departamento possui número exclusivo e nome repetível. Qual é a chave mais adequada?",
        "answer": "Número.",
        "choices": [
          "Número.",
          "Nome.",
          "Quantidade de empregados.",
          "A localização compartilhada.",
          "A data de fundação repetível."
        ],
        "explanation": "A regra de exclusividade garante a distinção entre departamentos."
      },
      {
        "prompt": "Um produto possui preço e descrição. Qual elemento é a entidade?",
        "answer": "Produto",
        "choices": [],
        "explanation": "Preço e descrição são propriedades do produto."
      },
      {
        "prompt": "Cada pedido tem itens numerados a partir de 1. Um item só existe dentro do seu pedido. Como identificar um item entre todos os pedidos?",
        "answer": "Combinar o identificador do pedido e o número do item.",
        "choices": [
          "Combinar o identificador do pedido e o número do item.",
          "Usar somente o número do item.",
          "Usar somente o identificador do pedido.",
          "Usar o preço unitário.",
          "Combinar número do item e quantidade comprada."
        ],
        "explanation": "O número se repete entre pedidos e cada pedido possui vários itens. A combinação identifica a ocorrência dependente."
      },
      {
        "prompt": "O código do funcionário só é exclusivo dentro de cada empresa. Qual combinação identifica o funcionário em um cadastro de várias empresas?",
        "answer": "Identificador da empresa e código do funcionário.",
        "choices": [
          "Identificador da empresa e código do funcionário.",
          "Código do funcionário sozinho.",
          "Nome da empresa sozinho.",
          "Código do funcionário e cargo repetível.",
          "Identificador da empresa isolado."
        ],
        "explanation": "A empresa delimita o espaço em que o código é único."
      },
      {
        "prompt": "Hoje todos os nomes são diferentes, mas o sistema aceita homônimos. O nome é uma chave confiável?",
        "answer": "Não, a regra permite repetição futura",
        "choices": [],
        "explanation": "Uma chave precisa continuar única em todas as instâncias permitidas."
      },
      {
        "prompt": "Um dependente tem número sequencial por titular. Dois titulares têm um dependente número 1. Existe conflito?",
        "answer": "Não, se a chave combinar titular e sequência",
        "choices": [],
        "explanation": "A identificação da entidade fraca inclui o contexto de seu titular."
      },
      {
        "prompt": "Uma pessoa tem vários telefones e um código exclusivo. Qual escolha evita depender de um atributo multivalorado para identificá-la?",
        "answer": "Usar o código como chave.",
        "choices": [
          "Usar o código como chave.",
          "Usar o primeiro telefone listado.",
          "Usar a quantidade de telefones.",
          "Usar o telefone mais recente, que pode ser compartilhado.",
          "Usar o nome, que admite homônimos."
        ],
        "explanation": "O código identifica a pessoa independentemente dos telefones."
      },
      {
        "prompt": "Um identificador é formado por campus e matrícula local. Cada parte pode se repetir isoladamente. Onde exigir unicidade?",
        "answer": "No par campus e matrícula",
        "choices": [],
        "explanation": "A identificação composta depende da combinação completa."
      }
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
      {
        "prompt": "Um funcionário pode cadastrar vários telefones. Como classificar telefone?",
        "answer": "Multivalorado.",
        "choices": [
          "Multivalorado.",
          "Univalorado.",
          "Derivado.",
          "Chave exclusiva.",
          "Relacionamento binário."
        ],
        "explanation": "Uma única entidade pode ter vários valores para esse atributo."
      },
      {
        "prompt": "Qual atributo guarda apenas um valor por ocorrência?",
        "answer": "Univalorado.",
        "choices": [
          "Univalorado.",
          "Multivalorado.",
          "Recursivo.",
          "Identificador necessariamente composto.",
          "Associação muitos para muitos."
        ],
        "explanation": "A quantidade permitida é um valor por ocorrência."
      },
      {
        "prompt": "O sistema guarda a data de nascimento e calcula a idade ao abrir a ficha. Como classificar a idade?",
        "answer": "Derivada.",
        "choices": [
          "Derivada.",
          "Chave da entidade.",
          "Multivalorada.",
          "Atributo multivalorado por definição.",
          "Entidade independente."
        ],
        "explanation": "A idade resulta da data de nascimento e da data de consulta."
      },
      {
        "prompt": "Nome separado em prenome e sobrenome é qual tipo de atributo quanto à estrutura?",
        "answer": "Composto.",
        "choices": [
          "Composto.",
          "Simples.",
          "Necessariamente derivado.",
          "Obrigatoriamente uma chave.",
          "Um relacionamento entre pessoas."
        ],
        "explanation": "Ele tem partes significativas no modelo."
      },
      {
        "prompt": "A data de nascimento é registrada diretamente. Como classificá-la quanto à origem?",
        "answer": "Armazenada.",
        "choices": [
          "Armazenada.",
          "Derivada da idade a cada acesso.",
          "Recursiva.",
          "Calculada a partir do salário.",
          "Obtida por contagem de registros."
        ],
        "explanation": "O valor é persistido diretamente no cadastro."
      },
      {
        "prompt": "Um funcionário tem um único endereço dividido em partes. Como classificá-lo?",
        "answer": "Composto e univalorado",
        "choices": [],
        "explanation": "Estrutura interna e quantidade são critérios independentes."
      },
      {
        "prompt": "Uma pessoa pode informar vários endereços, cada um dividido em rua, bairro e cidade. Como classificar endereço?",
        "answer": "Composto e multivalorado.",
        "choices": [
          "Composto e multivalorado.",
          "Simples e multivalorado.",
          "Composto e univalorado.",
          "Simples e univalorado.",
          "Derivado e necessariamente único."
        ],
        "explanation": "As partes internas tornam o endereço composto. A quantidade permitida por pessoa o torna multivalorado."
      },
      {
        "prompt": "A idade é gravada uma vez e nunca recalculada. Qual problema surge mesmo com o nascimento correto?",
        "answer": "A idade fica desatualizada após aniversários.",
        "choices": [
          "A idade fica desatualizada após aniversários.",
          "A data de nascimento muda sozinha.",
          "A entidade deixa de ter chave.",
          "A idade passa a identificar a pessoa.",
          "O valor se atualiza automaticamente por estar gravado."
        ],
        "explanation": "O valor derivado depende também da data de referência."
      },
      {
        "prompt": "Um campo contém vários e-mails separados por vírgulas. O que a regra de negócio revela apesar do campo único?",
        "answer": "O atributo é multivalorado no nível conceitual",
        "choices": [],
        "explanation": "O formato de armazenamento não determina quantos valores o conceito admite."
      },
      {
        "prompt": "Um sistema guarda apenas o ano de nascimento. É possível calcular a idade exata em qualquer dia do ano?",
        "answer": "Não, falta saber se o aniversário já passou",
        "choices": [],
        "explanation": "Pessoas nascidas no mesmo ano podem ter idades diferentes no mesmo dia."
      },
      {
        "prompt": "Um projeto tem vários funcionários e um funcionário participa de vários projetos. Onde registrar as horas de cada pessoa em cada projeto?",
        "answer": "Na associação entre ambos.",
        "choices": [
          "Na associação entre ambos.",
          "Como valor único do projeto.",
          "Como valor único da pessoa.",
          "Como total global da empresa.",
          "Como atributo do nome do projeto."
        ],
        "explanation": "O valor depende das duas ocorrências relacionadas."
      },
      {
        "prompt": "Um departamento tem vários prédios, e cada prédio pode receber vários departamentos. É preciso registrar a área ocupada por cada par. Como modelar?",
        "answer": "Relação M:N com atributo área",
        "choices": [],
        "explanation": "A área específica varia conforme o par de entidades."
      }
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
      {
        "prompt": "O que a cardinalidade máxima indica?",
        "answer": "Quantas associações uma ocorrência pode ter, no máximo.",
        "choices": [
          "Quantas associações uma ocorrência pode ter, no máximo.",
          "Quantos atributos formam uma entidade.",
          "Quantos registros já existem no banco.",
          "Quantas associações são obrigatórias no mínimo.",
          "Quantos atributos identificam uma entidade."
        ],
        "explanation": "A cardinalidade máxima expressa um limite da regra de negócio."
      },
      {
        "prompt": "Qual notação indica muitos para muitos?",
        "answer": "M:N",
        "choices": [
          "M:N",
          "1:N",
          "1:1",
          "1:0",
          "0:1"
        ],
        "explanation": "Os dois lados permitem múltiplas associações."
      },
      {
        "prompt": "Um departamento pode ter muitos funcionários. Cada funcionário pertence a um único departamento. Qual é a cardinalidade de Departamento para Funcionário?",
        "answer": "1:N.",
        "choices": [
          "1:N.",
          "M:N.",
          "1:1.",
          "N:1",
          "0:0"
        ],
        "explanation": "Um único departamento pode aparecer associado a vários funcionários, mas cada funcionário aponta para um departamento."
      },
      {
        "prompt": "Cada veículo tem no máximo uma vaga e cada vaga recebe no máximo um veículo. Qual é a cardinalidade máxima?",
        "answer": "1:1",
        "choices": [
          "1:1",
          "1:N",
          "M:N",
          "N:1",
          "Sem limite nos dois sentidos."
        ],
        "explanation": "O limite é um nos dois sentidos."
      },
      {
        "prompt": "Uma disciplina admite vários alunos e cada aluno cursa várias disciplinas. Qual é a relação?",
        "answer": "M:N",
        "choices": [
          "M:N",
          "1:1",
          "1:N",
          "N:1",
          "Nenhuma associação possível."
        ],
        "explanation": "A pluralidade existe nos dois sentidos."
      },
      {
        "prompt": "Dois funcionários da mesma empresa se supervisionam no modelo. O que torna a relação recursiva?",
        "answer": "Os dois papéis pertencem ao tipo Funcionário",
        "choices": [],
        "explanation": "Uma relação recursiva liga ocorrências do mesmo tipo de entidade."
      },
      {
        "prompt": "Um funcionário pode supervisionar vários colegas e ter no máximo um supervisor. Como representar essa regra?",
        "answer": "Relacionamento recursivo 1:N com os papéis supervisor e supervisionado.",
        "choices": [
          "Relacionamento recursivo 1:N com os papéis supervisor e supervisionado.",
          "Relacionamento recursivo M:N porque todos são funcionários.",
          "Relacionamento 1:1 porque cada funcionário tem no máximo um supervisor.",
          "Relação 1:N entre tipos obrigatoriamente distintos.",
          "Atributo simples sem referência a outro funcionário."
        ],
        "explanation": "O mesmo tipo de entidade participa em dois papéis. O limite de um supervisor vale de um lado e o de vários colegas vale do outro."
      },
      {
        "prompt": "Hoje cada professor orienta um aluno. A regra permite muitos alunos por professor e um orientador por aluno. Qual é o máximo de Professor para Aluno?",
        "answer": "1:N",
        "choices": [
          "1:N",
          "1:1",
          "M:N",
          "N:1",
          "Não há como definir mesmo conhecendo a regra."
        ],
        "explanation": "O limite vem da regra permitida, mesmo quando a amostra atual parece um para um."
      },
      {
        "prompt": "Uma pessoa pode indicar várias pessoas e também receber indicações de várias pessoas. Qual modelo é adequado?",
        "answer": "Recursivo M:N",
        "choices": [],
        "explanation": "O tipo Pessoa aparece nos dois papéis, ambos com multiplicidade máxima de muitos."
      },
      {
        "prompt": "Uma turma admite muitos estudantes. Cada estudante pode estar em uma turma por semestre e mudar no semestre seguinte. Considerando todo o histórico, qual relação é possível entre estudante e turma?",
        "answer": "M:N ao longo do tempo",
        "choices": [],
        "explanation": "O limite de uma turma se aplica a um semestre. O histórico permite várias de ambos os lados."
      },
      {
        "prompt": "Cada empregado deve pertencer a exatamente um setor. Um setor pode estar vazio. Qual é o mínimo de empregados por setor?",
        "answer": "Zero.",
        "choices": [
          "Zero.",
          "Um.",
          "Dois.",
          "O número de setores cadastrados.",
          "O total de empregados da empresa."
        ],
        "explanation": "A obrigatoriedade do empregado não obriga o setor a ter empregados."
      },
      {
        "prompt": "Um projeto pode existir sem alocação. Quando houver participação, é preciso guardar as horas por pessoa. Qual combinação atende?",
        "answer": "Participação opcional do projeto e horas na relação",
        "choices": [],
        "explanation": "O mínimo é zero para o projeto e as horas dependem da associação."
      }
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
      {
        "prompt": "Todo funcionário precisa trabalhar em um departamento. Como é a participação de Funcionário nessa relação?",
        "answer": "Obrigatória.",
        "choices": [
          "Obrigatória.",
          "Opcional.",
          "Recursiva.",
          "Derivada.",
          "Multivalorada."
        ],
        "explanation": "A regra exige pelo menos uma associação para cada funcionário."
      },
      {
        "prompt": "Que participação admite nenhuma associação?",
        "answer": "Opcional.",
        "choices": [
          "Opcional.",
          "Obrigatória.",
          "Composta.",
          "Exclusivamente total.",
          "Obrigatória com mínimo um."
        ],
        "explanation": "Uma participação opcional permite mínimo zero."
      },
      {
        "prompt": "Um gerente pode assumir vários departamentos em datas diferentes. Onde registrar o início de cada gestão?",
        "answer": "No relacionamento entre gerente e departamento.",
        "choices": [
          "No relacionamento entre gerente e departamento.",
          "Em uma única data na ficha do gerente.",
          "Na data de criação do departamento.",
          "Em uma data única para todos os departamentos.",
          "Na data de admissão do gerente na empresa."
        ],
        "explanation": "A data descreve uma gestão específica, formada pelo gerente e pelo departamento."
      },
      {
        "prompt": "Uma configuração só existe vinculada a uma conta. Que participação a configuração tem nessa relação?",
        "answer": "Obrigatória.",
        "choices": [
          "Obrigatória.",
          "Opcional.",
          "Indeterminada pelo enunciado.",
          "Multivalorada por definição.",
          "Opcional sempre que a conta já existir."
        ],
        "explanation": "Cada configuração exige uma conta associada."
      },
      {
        "prompt": "Um departamento pode ser criado antes de ter gerente. Qual o mínimo de gerentes na criação?",
        "answer": "Zero.",
        "choices": [
          "Zero.",
          "Um.",
          "Dois.",
          "O número de funcionários.",
          "O número de projetos ativos."
        ],
        "explanation": "A existência do departamento independe de um gerente nesse momento."
      },
      {
        "prompt": "A data de contratação vale para o funcionário em toda a empresa, independentemente de projetos. Onde guardá-la se há uma única contratação por funcionário?",
        "answer": "Em Funcionário",
        "choices": [],
        "explanation": "A contratação depende apenas do funcionário nesse contexto."
      },
      {
        "prompt": "Funcionários podem trabalhar em vários projetos, e cada projeto reúne vários funcionários. Como guardar as horas individuais de cada projeto?",
        "answer": "Relacionamento M:N com horas em cada associação.",
        "choices": [
          "Relacionamento M:N com horas em cada associação.",
          "Relacionamento 1:N com horas em cada projeto.",
          "Relacionamento M:N com um único total por funcionário.",
          "Relacionamento 1:1 com horas no funcionário.",
          "Relacionamento M:N com um único total do projeto."
        ],
        "explanation": "O par funcionário e projeto determina as horas. Um total isolado perde a divisão do trabalho entre projetos."
      },
      {
        "prompt": "A conta admite no máximo uma configuração e pode existir sem ela. Toda configuração pertence a uma única conta. Quais são os limites?",
        "answer": "Conta com 0 a 1 configuração e configuração com 1 conta.",
        "choices": [
          "Conta com 0 a 1 configuração e configuração com 1 conta.",
          "Conta com 1 configuração e configuração com 0 a 1 conta.",
          "Ambos os lados obrigatoriamente com 1.",
          "Conta com várias configurações e configuração sem conta.",
          "Ambos os lados com mínimo zero e máximo um."
        ],
        "explanation": "Os máximos são iguais, mas os mínimos são diferentes."
      },
      {
        "prompt": "Uma pessoa pode gerenciar o mesmo setor em períodos separados. O par pessoa e setor basta para distinguir gestões históricas?",
        "answer": "Não, é preciso distinguir também cada período",
        "choices": [],
        "explanation": "O par se repete. Uma data inicial distinta por gestão pode diferenciar as ocorrências."
      },
      {
        "prompt": "Um funcionário trabalha 10 horas em A e 15 em B. Outro trabalha 5 em A. O que se perde ao guardar só os totais por projeto?",
        "answer": "A distribuição de horas por funcionário",
        "choices": [],
        "explanation": "O total de A é 15, mas não informa quanto veio de cada funcionário."
      },
      {
        "prompt": "Duas aplicações inserem configurações. Uma aceita salvar sem conta, embora a conta seja obrigatória. Qual solução comum protege o banco?",
        "answer": "Exigir no SGBD uma referência obrigatória a uma conta existente.",
        "choices": [
          "Exigir no SGBD uma referência obrigatória a uma conta existente.",
          "Validar apenas a interface mais usada.",
          "Fazer backup após cada inclusão.",
          "Aceitar valores nulos e verificar só os preenchidos.",
          "Conferir a existência da conta somente ao consultar."
        ],
        "explanation": "Uma restrição central impede registros sem a associação exigida por qualquer caminho."
      },
      {
        "prompt": "Uma aplicação grava horas por projeto e outra guarda cópias independentes dos mesmos lançamentos. Como evitar divergências mantendo o detalhamento?",
        "answer": "Usar lançamentos compartilhados por funcionário e projeto e calcular totais em consultas",
        "choices": [],
        "explanation": "O SGBD pode consultar a mesma fonte de associações para gerar diferentes totais sem duplicar os dados."
      }
    ]
  }
];
