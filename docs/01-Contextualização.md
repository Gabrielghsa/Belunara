## Introdução
O Projeto Salão consiste na idealização e no desenvolvimento de um sistema para apoiar a operação de uma rede de salões de beleza. A proposta é centralizar informações e atividades relacionadas aos estabelecimentos, aos profissionais, aos serviços oferecidos e aos agendamentos, considerando tanto a experiência dos clientes quanto às necessidades de quem participa da gestão e da prestação dos serviços.
A iniciativa também possui um propósito de aprendizagem: será desenvolvida como um projeto pessoal durante o período de férias, com foco no estudo e no aprofundamento de conhecimentos de desenvolvimento front-end e back-end. Dessa forma, além de buscar uma solução coerente para um cenário de negócio, o projeto permitirá praticar etapas de desenvolvimento de software, desde o levantamento e a documentação até a modelagem, implementação, testes e evolução da aplicação.
A concepção considera uma estrutura expansível. Embora a implementação possa começar com um cenário reduzido, a solução deverá ser planejada para atender mais de um estabelecimento, com diferentes profissionais vinculados às unidades. Cada profissional poderá manter vínculo ativo com apenas um estabelecimento por vez; caso passe a trabalhar em outra unidade, o vínculo anterior deverá ser encerrado e um novo deverá ser registrado, preservando o histórico.
## Problema que o projeto pretende abordar
Em salões de beleza, parte da organização do atendimento pode depender de contatos por telefone, conversas presenciais, mensagens e controles mantidos separadamente. Quando as informações ficam distribuídas entre diferentes canais ou registros, podem surgir dificuldades para consultar horários disponíveis, compreender as características dos serviços, organizar a agenda dos profissionais e acompanhar os atendimentos.
A ausência de uma visão centralizada também pode tornar mais trabalhosa a rotina da recepção e da gerência. A recepcionista precisa registrar corretamente as solicitações recebidas por telefone ou presencialmente; os profissionais precisam consultar os compromissos associados a eles e ter acesso às informações necessárias para realizar o atendimento; e os responsáveis pela unidade precisam acompanhar a operação.
Em uma rede com mais de um estabelecimento, esses desafios podem se ampliar. A administração precisa distinguir as informações de cada unidade e, ao mesmo tempo, obter uma visão consolidada do negócio. Portanto, o problema central a ser investigado é como organizar e integrar as informações e os processos de atendimento e agendamento de uma rede de salões, reduzindo a dependência de controles dispersos e facilitando o acompanhamento da operação.
## Objetivos
### Objetivo geral
Planejar e desenvolver um sistema web para apoiar a organização e a gestão de uma rede de salões, centralizando informações sobre estabelecimentos, profissionais, serviços e agendamentos, além de oferecer meios adequados de interação para clientes, recepcionistas, profissionais e gestores.
### Objetivos específicos
Compreender o funcionamento do negócio por meio da identificação dos stakeholders, da construção de personas e do levantamento de suas necessidades e dificuldades.
Documentar os processos atuais de atendimento e agendamento por meio de diagramas BPMN AS-IS, antes de propor mudanças.
Identificar oportunidades de melhoria e, posteriormente, definir requisitos funcionais, requisitos não funcionais e regras de negócio.
Planejar uma estrutura que permita administrar múltiplos estabelecimentos e seus respectivos profissionais, preservando o histórico dos vínculos profissionais.
Estudar e aplicar conceitos de front-end, incluindo estruturação de interfaces, CSS, responsividade, acessibilidade e experiência do usuário.
Estudar e aplicar conceitos de back-end, incluindo organização da aplicação, APIs, validações, autenticação, autorização e comunicação com banco de dados, conforme o escopo que vier a ser definido.
Praticar modelagem de dados, integração entre as camadas da aplicação, testes e documentação técnica.
Construir uma interface clara e consistente, adequada aos diferentes perfis de usuários e aos contextos de uso.
## Justificativa
A escolha do domínio de salões de beleza permite explorar um cenário de negócio com diferentes participantes, rotinas e necessidades. O agendamento, por exemplo, envolve a disponibilidade dos profissionais, as características e a duração dos serviços, os dados necessários para identificar o cliente e a organização da agenda. Esses elementos oferecem oportunidades para estudar regras de negócio, consistência de dados e interação entre usuários.
A proposta de considerar uma rede de estabelecimentos amplia o desafio técnico e de modelagem. Será necessário pensar na separação dos dados por unidade, na administração centralizada e local, nos vínculos dos profissionais e na preservação de históricos. Essas decisões permitem exercitar a construção de uma estrutura de dados mais próxima de um cenário real, sem exigir que todas as funcionalidades sejam implementadas de uma só vez.
Do ponto de vista do desenvolvimento, o projeto foi escolhido como oportunidade de consolidar conhecimentos de front-end e back-end em uma aplicação completa. O foco não será apenas obter um sistema funcional, mas compreender as decisões tomadas em cada etapa, justificar a arquitetura e desenvolver uma interface bem trabalhada, responsiva e coerente com as necessidades identificadas.
## Público-alvo
O público-alvo direto do sistema será composto por pessoas que utilizam, executam ou administram os serviços de uma rede de salões. Inicialmente, são considerados os seguintes grupos:
Clientes: pessoas interessadas em conhecer os serviços disponíveis e agendar atendimentos, seja diretamente pelo site ou com o auxílio da recepcionista.
Recepcionistas: profissionais responsáveis pelo atendimento presencial e telefônico, incluindo o registro de agendamentos solicitados pelos clientes.
Profissionais: pessoas que executam os serviços e precisam consultar os agendamentos associados a si, registrar observações e acessar informações pertinentes ao atendimento.
Gerentes de estabelecimento: responsáveis pela administração operacional de uma unidade e pelo acompanhamento de sua equipe, serviços e agendamentos.
Administradores da rede: responsáveis pela gestão geral dos estabelecimentos e pelo acompanhamento de informações e indicadores individuais e consolidados.

## Premissas iniciais do negócio
As premissas abaixo registram decisões já tomadas durante a idealização. Elas não substituem a especificação completa das regras de negócio, que será elaborada em etapa posterior.
O sistema será planejado para atender uma rede com múltiplos estabelecimentos.
Cada profissional terá vínculo ativo com apenas um estabelecimento por vez.
A mudança de estabelecimento exigirá o encerramento do vínculo atual e o registro de um novo vínculo.
O sistema deverá preservar o histórico dos vínculos profissionais.
O cliente poderá consultar informações dos serviços e realizar agendamentos pelo site.
A recepcionista poderá registrar agendamentos em nome de clientes que entrarem em contato por telefone ou presencialmente.
O profissional poderá consultar os agendamentos associados a ele, registrar observações e consultar informações do cliente quando necessário.
O cancelamento de um agendamento pelo profissional dependerá de autorização do gerente.
O gerente administrará o estabelecimento ao qual estiver associado.
O administrador da rede terá controle sobre todos os estabelecimentos e acesso a informações gerais e indicadores de desempenho.

