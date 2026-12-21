// Cada questão traz enunciado, resposta, duas alternativas e explicação.
const quizzes = [
  {
    id: 'sgbd', title: 'Banco de dados e SGBD', sections: ['conceito-de-banco-de-dados', 'aplicacoes-com-e-sem-sgbd', 'vantagens-de-um-sgbd'],
    questions: [
      ['Para que serve um banco de dados?', 'Armazenar informações para recuperá-las depois.', 'Desenhar diagramas de classes.', 'Definir quem desenvolve a aplicação.', 'O banco reúne dados do mundo real para consultas e operações futuras.'],
      ['Dois programas precisam consultar o mesmo cadastro. O que o SGBD pode assumir?', 'A execução das consultas sobre os dados compartilhados.', 'A criação das telas dos dois programas.', 'A escolha das informações relevantes para o negócio.', 'Os programas podem solicitar operações ao mesmo gerenciador, sem implementar cada mecanismo de busca.'],
      ['Um aluno tem endereços diferentes em três cadastros duplicados. Qual medida trata a causa da divergência?', 'Manter um cadastro de referência compartilhado pelos três sistemas.', 'Fazer backup diário dos três cadastros.', 'Acelerar a consulta de cada cadastro.', 'Controlar a redundância reduz as cópias que precisam ser atualizadas juntas. Um backup preservaria inclusive as divergências.']
    ]
  },
  {
    id: 'gestao', title: 'Usuários e integridade', sections: ['usuarios-de-um-sgbd', 'vantagens-de-um-sgbd', 'vantagens-de-um-sgbd'],
    questions: [
      ['Quem administra o banco de dados?', 'DBA.', 'Usuário final.', 'Projetista de interfaces.', 'DBA é a sigla de Database Administrator.'],
      ['O professor pode lançar notas e o aluno só pode consultá-las. Qual recurso atende a essa regra?', 'Controle de acesso.', 'Controle de redundância.', 'Recuperação de dados.', 'As permissões determinam quais operações cada usuário pode realizar.'],
      ['Uma pessoa autorizada a excluir cursos tenta apagar um curso com matrículas ativas. A regra vale para todos. O que deve bloquear a exclusão?', 'Uma restrição de integridade que considere as matrículas.', 'A remoção da permissão de excluir qualquer curso.', 'Uma cópia das matrículas antes da exclusão.', 'A operação depende do estado dos dados. Uma permissão geral impediria também as exclusões válidas.']
    ]
  },
  {
    id: 'modelos', title: 'Abstração e modelos', sections: ['modelo-de-dados', 'abstracao-de-dados', 'modelo-de-dados'],
    questions: [
      ['Qual modelo mostra entidades e relacionamentos próximos da linguagem do usuário?', 'Modelo de alto nível.', 'Modelo físico de baixo nível.', 'Estado atual do banco.', 'O MER descreve conceitos do domínio antes de definir como serão armazenados.'],
      ['Uma clínica registra nome e contato do paciente e dispensa detalhes irrelevantes para o atendimento. Qual princípio aplicou?', 'Abstração de dados.', 'Recuperação de dados.', 'Controle de acesso.', 'Abstrair é selecionar as características necessárias para representar algo no contexto escolhido.'],
      ['A equipe desenhou o MER, traduziu-o para tabelas e escolheu a organização física dos registros. Qual é a sequência dos modelos?', 'Alto nível → representação → baixo nível.', 'Representação → baixo nível → alto nível.', 'Alto nível → baixo nível → representação.', 'O MER é conceitual, as tabelas expressam o modelo relacional e a organização física depende do armazenamento.']
    ]
  },
  {
    id: 'esquema', title: 'Esquema, DDL e DML', sections: ['linguagens', 'esquemas-instancias-e-estado-do-banco-de-dados', 'linguagens'],
    questions: [
      ['Qual linguagem define a estrutura do banco?', 'DDL.', 'DML.', 'MER.', 'A DDL define o esquema. A DML manipula os dados.'],
      ['O salário de Ana mudou de 5.500 para 6.000. O que mudou no banco?', 'A instância, por uma operação de DML.', 'O esquema, por uma operação de DDL.', 'O tipo do atributo salário.', 'O valor de um registro mudou. A estrutura que admite esse valor continua a mesma.'],
      ['Uma equipe cria o campo matrícula, preenche os registros e exige que a matrícula seja única. Qual sequência classifica as três operações?', 'DDL → DML → DDL.', 'DML → DDL → DML.', 'DDL → DML → DML.', 'Criar o campo e definir uma restrição alteram o esquema. Preencher os registros altera os dados.']
    ]
  },
  {
    id: 'entidades', title: 'Entidades e chaves', sections: ['entidades', 'chaves', 'entidades'],
    questions: [
      ['No cadastro de uma empresa, o que representa Funcionário, descrito por nome e salário?', 'Um tipo de entidade.', 'Um atributo derivado.', 'Um relacionamento.', 'Funcionário representa os objetos descritos pelos atributos nome e salário.'],
      ['Dois funcionários têm o mesmo nome. Qual atributo pode identificá-los individualmente?', 'Um código exclusivo para cada funcionário.', 'O nome completo repetido.', 'O departamento onde trabalham juntos.', 'Uma chave precisa distinguir cada ocorrência, mesmo quando outras propriedades coincidem.'],
      ['Cada pedido tem itens numerados a partir de 1. Um item só existe dentro do seu pedido. Como identificar um item entre todos os pedidos?', 'Combinar o identificador do pedido e o número do item.', 'Usar somente o número do item.', 'Usar somente o identificador do pedido.', 'O número se repete entre pedidos e cada pedido possui vários itens. A combinação identifica a ocorrência dependente.']
    ]
  },
  {
    id: 'atributos', title: 'Tipos de atributos', sections: ['tipos-de-atributos', 'tipos-de-atributos', 'tipos-de-atributos'],
    questions: [
      ['Um funcionário pode cadastrar vários telefones. Como classificar telefone?', 'Multivalorado.', 'Univalorado.', 'Derivado.', 'Uma única entidade pode ter vários valores para esse atributo.'],
      ['O sistema guarda a data de nascimento e calcula a idade ao abrir a ficha. Como classificar a idade?', 'Derivada.', 'Chave da entidade.', 'Multivalorada.', 'A idade resulta da data de nascimento e da data de consulta.'],
      ['Uma pessoa pode informar vários endereços, cada um dividido em rua, bairro e cidade. Como classificar endereço?', 'Composto e multivalorado.', 'Simples e multivalorado.', 'Composto e univalorado.', 'As partes internas tornam o endereço composto. A quantidade permitida por pessoa o torna multivalorado.']
    ]
  },
  {
    id: 'cardinalidade', title: 'Relacionamentos e cardinalidade', sections: ['cardinalidade', 'cardinalidade', 'relacionamento-recursivo'],
    questions: [
      ['O que a cardinalidade máxima indica?', 'Quantas associações uma ocorrência pode ter, no máximo.', 'Quantos atributos formam uma entidade.', 'Quantos registros já existem no banco.', 'A cardinalidade máxima expressa um limite da regra de negócio.'],
      ['Um departamento pode ter muitos funcionários. Cada funcionário pertence a um único departamento. Qual é a cardinalidade de Departamento para Funcionário?', '1:N.', 'M:N.', '1:1.', 'Um único departamento pode aparecer associado a vários funcionários, mas cada funcionário aponta para um departamento.'],
      ['Um funcionário pode supervisionar vários colegas e ter no máximo um supervisor. Como representar essa regra?', 'Relacionamento recursivo 1:N com os papéis supervisor e supervisionado.', 'Relacionamento recursivo M:N porque todos são funcionários.', 'Relacionamento 1:1 porque cada funcionário tem no máximo um supervisor.', 'O mesmo tipo de entidade participa em dois papéis. O limite de um supervisor vale de um lado e o de vários colegas vale do outro.']
    ]
  },
  {
    id: 'participacao', title: 'Participação e atributos da relação', sections: ['restricao-de-participacao', 'relacionamento-com-atributos', 'relacionamento-com-atributos'],
    questions: [
      ['Todo funcionário precisa trabalhar em um departamento. Como é a participação de Funcionário nessa relação?', 'Obrigatória.', 'Opcional.', 'Recursiva.', 'A regra exige pelo menos uma associação para cada funcionário.'],
      ['Um gerente pode assumir vários departamentos em datas diferentes. Onde registrar o início de cada gestão?', 'No relacionamento entre gerente e departamento.', 'Em uma única data na ficha do gerente.', 'Na data de criação do departamento.', 'A data descreve uma gestão específica, formada pelo gerente e pelo departamento.'],
      ['Funcionários podem trabalhar em vários projetos, e cada projeto reúne vários funcionários. Como guardar as horas individuais de cada projeto?', 'Relacionamento M:N com horas em cada associação.', 'Relacionamento 1:N com horas em cada projeto.', 'Relacionamento M:N com um único total por funcionário.', 'O par funcionário e projeto determina as horas. Um total isolado perde a divisão do trabalho entre projetos.']
    ]
  }
];
