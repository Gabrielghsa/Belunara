## Personas 
<img width="1920" height="1080" alt="1" src="https://github.com/user-attachments/assets/38d46aae-735b-4a55-ab48-2b3048dd7c05" />
<img width="1920" height="1080" alt="2" src="https://github.com/user-attachments/assets/711a352f-c1fb-438b-8d85-4c8705796b13" />
<img width="1920" height="1080" alt="3" src="https://github.com/user-attachments/assets/3aba5b86-c0f8-4333-9775-4a0ef92f9f1a" />
<img width="1920" height="1080" alt="4" src="https://github.com/user-attachments/assets/64628b28-ff00-48b6-b10d-ee55e5372289" />
<img width="1920" height="1080" alt="5" src="https://github.com/user-attachments/assets/28e24ab0-fee5-46b6-815f-13c3a6232179" />

## Histórias de Usuário

<img width="1124" height="889" alt="HS" src="https://github.com/user-attachments/assets/f3656376-09e6-4fce-9116-5133da610680" />

# Belunara — Especificação de Requisitos

**Versão:** 1.0  
**Projeto:** Belunara — Sistema de Gerenciamento de Rede de Salões de Beleza  
**Documento:** Especificação de Requisitos

---

## 1. Introdução

Este documento apresenta a especificação dos requisitos funcionais, requisitos não funcionais e regras de negócio da plataforma Belunara.

A Belunara é um sistema destinado ao gerenciamento de uma rede de salões de beleza, oferecendo funcionalidades para clientes, recepcionistas, profissionais, gerentes e administradores da rede.

O desenvolvimento será realizado por etapas. Inicialmente, serão priorizadas as funcionalidades operacionais de um estabelecimento, mantendo a arquitetura preparada para a expansão e administração de múltiplos salões.

## 2. Escopo do Sistema

A plataforma deverá contemplar:

- Apresentação institucional dos estabelecimentos.
- Cadastro e autenticação de usuários.
- Gerenciamento de clientes, profissionais e funcionários.
- Gerenciamento de serviços.
- Agendamento e gerenciamento de atendimentos.
- Controle de disponibilidade dos profissionais.
- Gerenciamento de produtos e estoque.
- Reservas de produtos.
- Avaliações dos profissionais e estabelecimentos.
- Notificações relacionadas aos agendamentos.
- Administração de múltiplos estabelecimentos.

### 2.1. Perfis de Usuário

O sistema deverá contemplar os seguintes perfis:

| Perfil | Responsabilidade |
|---|---|
| Cliente | Consultar serviços, realizar agendamentos, reservar produtos e registrar avaliações. |
| Recepcionista | Gerenciar agendamentos, auxiliar clientes e administrar reservas. |
| Profissional | Consultar sua agenda e atualizar o status dos atendimentos. |
| Gerente | Administrar as operações e consultar informações do estabelecimento. |
| Administrador da rede | Gerenciar os estabelecimentos e a estrutura geral da plataforma. |

### 2.2. Limitações do Escopo Atual

- O processamento de pagamentos não será implementado inicialmente.
- A administração centralizada da rede ficará para uma etapa posterior.
- A implementação inicial priorizará as operações de um estabelecimento, considerando a futura expansão para múltiplos salões.

---

# 3. Requisitos Funcionais (RF)

Os requisitos funcionais descrevem as funcionalidades e operações que o sistema deverá disponibilizar aos seus usuários.

## 3.1. Institucional e Serviços

| Código | Descrição |
|---|---|
| RF-001 | O sistema deverá apresentar informações institucionais do salão, incluindo endereço, contato, horário de funcionamento e galeria de imagens. |
| RF-002 | O sistema deverá disponibilizar um catálogo de serviços contendo descrição, preço e duração prevista de cada serviço. |
| RF-003 | O sistema deverá apresentar os profissionais vinculados ao estabelecimento e suas informações profissionais. |

## 3.2. Usuários e Autenticação

| Código | Descrição |
|---|---|
| RF-004 | O sistema deverá permitir o cadastro, login, recuperação de acesso e gerenciamento dos dados pessoais dos clientes. |
| RF-005 | O sistema deverá permitir o gerenciamento dos usuários internos, incluindo recepcionistas, profissionais e gerentes. |
| RF-006 | O sistema deverá controlar o acesso às funcionalidades conforme o perfil e as permissões de cada usuário. |

## 3.3. Agendamentos

| Código | Descrição |
|---|---|
| RF-007 | O sistema deverá permitir a consulta da disponibilidade de horários dos profissionais para a realização de agendamentos. |
| RF-008 | O sistema deverá permitir que clientes e recepcionistas realizem agendamentos, selecionando cliente, serviço, profissional, data e horário. |
| RF-009 | O sistema deverá permitir a consulta, alteração e cancelamento de agendamentos, respeitando as permissões e os prazos estabelecidos. |
| RF-010 | O sistema deverá permitir que profissionais consultem suas agendas e atualizem o status dos atendimentos. |
| RF-011 | O sistema deverá permitir que a recepção e a gerência consultem e gerenciem a agenda do estabelecimento. |
| RF-012 | O sistema deverá calcular e apresentar o horário previsto de término dos atendimentos com base na duração dos serviços. |

## 3.4. Gerenciamento do Estabelecimento

| Código | Descrição |
|---|---|
| RF-013 | O sistema deverá permitir o cadastro, consulta, atualização e desativação dos serviços oferecidos pelo estabelecimento. |
| RF-014 | O sistema deverá permitir o gerenciamento dos profissionais vinculados ao estabelecimento. |
| RF-015 | O sistema deverá permitir a configuração dos horários de funcionamento e da disponibilidade dos profissionais. |
| RF-016 | O sistema deverá disponibilizar à gerência informações administrativas e indicadores sobre os atendimentos e as operações do estabelecimento. |

## 3.5. Produtos e Reservas

| Código | Descrição |
|---|---|
| RF-017 | O sistema deverá disponibilizar um catálogo de produtos com informações e quantidades disponíveis para reserva. |
| RF-018 | O sistema deverá permitir que clientes realizem reservas de produtos disponíveis, informando a data prevista para retirada. |
| RF-019 | O sistema deverá permitir que funcionários consultem e gerenciem as reservas, registrando a retirada ou o cancelamento. |
| RF-020 | O sistema deverá atualizar automaticamente o estoque conforme as reservas, retiradas, cancelamentos e expirações. |

## 3.6. Avaliações

| Código | Descrição |
|---|---|
| RF-021 | O sistema deverá permitir que clientes avaliem opcionalmente os serviços realizados pelos profissionais e o estabelecimento, registrando notas e comentários. |
| RF-022 | O sistema deverá permitir que a gerência consulte as avaliações recebidas pelo estabelecimento e seus profissionais. |

## 3.7. Comunicação

| Código | Descrição |
|---|---|
| RF-023 | O sistema deverá enviar notificações aos clientes sobre confirmações, lembretes, alterações e cancelamentos de agendamentos. |

---

# 4. Requisitos Não Funcionais (RNF)

Os requisitos não funcionais definem as características de qualidade, segurança, desempenho e manutenção que o sistema deverá apresentar.

| Código | Categoria | Descrição |
|---|---|---|
| RNF-001 | Usabilidade | O sistema deverá possuir interface intuitiva, organizada e de fácil utilização. |
| RNF-002 | Responsividade | O sistema deverá adaptar sua interface a computadores, tablets e dispositivos móveis. |
| RNF-003 | Segurança | O sistema deverá armazenar senhas utilizando mecanismos seguros de hash e proteger os dados contra acessos não autorizados. |
| RNF-004 | Controle de acesso | O sistema deverá garantir que cada usuário acesse somente os dados e funcionalidades permitidos para seu perfil e estabelecimento. |
| RNF-005 | Desempenho | O sistema deverá executar operações comuns em tempo adequado, sem prejudicar a experiência de utilização. |
| RNF-006 | Compatibilidade | O sistema deverá funcionar nos principais navegadores modernos. |
| RNF-007 | Integridade | O sistema deverá preservar a consistência dos dados, evitando duplicidades, conflitos de agendamentos e inconsistências no estoque. |
| RNF-008 | Manutenibilidade | O sistema deverá possuir código organizado, modular e de fácil manutenção. |
| RNF-009 | Escalabilidade | A arquitetura deverá permitir a expansão da plataforma para múltiplos estabelecimentos sem exigir a reconstrução dos módulos existentes. |
| RNF-010 | Privacidade | O sistema deverá tratar os dados pessoais dos usuários conforme as disposições da LGPD. |
| RNF-011 | Confiabilidade | O sistema deverá garantir a integridade das operações mesmo quando houver solicitações simultâneas de agendamentos e reservas. |
| RNF-012 | Disponibilidade | O sistema deverá permanecer disponível para utilização durante os períodos de funcionamento dos estabelecimentos. |

---

# 5. Regras de Negócio (RN)

As regras de negócio estabelecem as condições e restrições que deverão ser respeitadas durante a execução das operações do sistema.

## 5.1. Estabelecimentos e Usuários

| Código | Descrição |
|---|---|
| RN-001 | A plataforma deverá permitir o gerenciamento de múltiplos estabelecimentos pertencentes à mesma rede. |
| RN-002 | Cada estabelecimento deverá possuir seus próprios dados operacionais, incluindo profissionais, serviços, agendamentos, produtos e estoque. |
| RN-003 | Cada gerente poderá administrar somente um estabelecimento. |
| RN-004 | Os usuários internos deverão possuir permissões compatíveis com seus perfis e vínculos com os estabelecimentos. |
| RN-005 | O administrador da rede poderá gerenciar os estabelecimentos e seus respectivos vínculos administrativos. |

## 5.2. Agendamentos

| Código | Descrição |
|---|---|
| RN-006 | Todo agendamento deverá estar associado a um cliente, um estabelecimento, um profissional e um serviço. |
| RN-007 | Um profissional não poderá possuir dois agendamentos com horários conflitantes. |
| RN-008 | Um cliente não poderá possuir dois agendamentos com horários conflitantes. |
| RN-009 | A duração prevista do atendimento deverá considerar a duração cadastrada para o serviço. |
| RN-010 | Os agendamentos deverão respeitar os horários de funcionamento e a disponibilidade do profissional. |
| RN-011 | A recepcionista somente poderá agendar profissionais disponíveis no horário solicitado. |
| RN-012 | O cliente poderá cancelar seu agendamento com antecedência mínima de 24 horas do horário de início. |
| RN-013 | Cancelamentos realizados fora do prazo de 24 horas dependerão de autorização da gerência. |
| RN-014 | Alterações nos agendamentos deverão respeitar as regras de disponibilidade e ausência de conflitos. |
| RN-015 | O status de um agendamento deverá representar corretamente sua situação, incluindo confirmação, cancelamento e atendimento realizado. |

## 5.3. Produtos e Reservas

| Código | Descrição |
|---|---|
| RN-016 | Cada produto deverá pertencer ao estoque de um estabelecimento específico. |
| RN-017 | Uma reserva somente poderá ser realizada quando houver quantidade disponível no estoque. |
| RN-018 | A quantidade reservada deverá ser retirada do estoque disponível para novas reservas. |
| RN-019 | A retirada do produto deverá concluir a reserva, mantendo a baixa da quantidade no estoque. |
| RN-020 | A reserva deverá expirar automaticamente às 00:00 do dia seguinte à data prevista para retirada, caso não tenha sido retirada. |
| RN-021 | Quando uma reserva expirar ou for cancelada, sua quantidade deverá retornar ao estoque disponível. |
| RN-022 | O sistema não realizará vendas ou pagamentos de produtos no escopo operacional atual. |

**Exemplo de expiração de reserva:**

Uma reserva realizada para retirada no dia 10 de janeiro, às 12:00, permanecerá válida até o final desse dia.

Caso o produto não seja retirado, a reserva expirará automaticamente às 00:00 do dia 11 de janeiro, e a quantidade reservada retornará ao estoque disponível.

A expiração deverá ocorrer automaticamente, independentemente de o sistema estar sendo utilizado por algum funcionário ou cliente naquele momento.

## 5.4. Avaliações

| Código | Descrição |
|---|---|
| RN-023 | A avaliação será opcional para o cliente após a realização do atendimento. |
| RN-024 | O cliente poderá avaliar separadamente o profissional responsável pelo atendimento e o estabelecimento. |
| RN-025 | Somente clientes que realizaram o atendimento poderão registrar avaliações relacionadas a ele. |
| RN-026 | As avaliações deverão utilizar uma escala de notas definida pelo sistema e poderão conter comentários. |

As avaliações do profissional e do estabelecimento serão independentes. O cliente poderá avaliar somente o profissional, somente o estabelecimento ou ambos.

## 5.5. Estrutura Financeira e Expansão

| Código | Descrição |
|---|---|
| RN-027 | O processamento de pagamentos não fará parte das funcionalidades operacionais da versão atual. |
| RN-028 | A plataforma deverá manter sua estrutura preparada para futuras integrações financeiras e expansão da rede de estabelecimentos. |

---

# 6. Funcionalidades Futuras

As funcionalidades abaixo não fazem parte da implementação inicial, mas estão previstas para futuras etapas de desenvolvimento.

| Funcionalidade | Etapa prevista |
|---|---|
| Administração centralizada da rede | Etapa 2 |
| Cadastro e gerenciamento de novos estabelecimentos | Etapa 2 |
| Gerenciamento centralizado de gerentes | Etapa 2 |
| Indicadores consolidados de toda a rede | Etapa 2 |
| Integração com plataformas de pagamento | Etapa 3 |
| Funcionalidades financeiras | Etapa 3 |

---
