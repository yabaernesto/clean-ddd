# Design de Software & Clean Architecture

Design de Software é diferente de Arquitetura de Software. Clean Architecture e DDD são coisas que não têm relação nenhuma, podemos ter um ser ter o outro.

## DDD

DDD é um **Design de Software** é uma metodologia para converter um problema real em software, que ensina como se deve correlacionar os problemas que se tem na hora de desenvolver um software (como se vai lidar com a necessidade do cliente e traduzir para uma linguagem de domínio).

DDD (Domain-Driven Design / Design Dirigido a Domínios): é uma metodologia para Design de Software.
É uma forma de manter uma comunicação clara e padronizada entre todas as partes do desenvolvimento de um software. Como vamos converter um problema da vida real em um pedaço de Software, DDD é uma metodologia pra isso.

### Domínio

Domínio: Área de entendimento:

### Domain Experts (Experts de Domínio):

1.  Sáo ás pessoas que entendem a fundo a problemática que se está resolvendo no software. São pessoas que estão no dia-a-dia lidando com as situações a qual se está a criar o software para auxiliar.
2.  Conversas com o/s Experts (entender o problema)

### Linguagem ubíqua:

1.  É uma linguagem universal, em que todas ás pessoas envolvidas na construção do software com a resolução do problema consigam conversar por igual.

- Agregados
- Values Objects (propriedades das entidades que possuem regras de negócios associadas a essas entidades: formatações, validações, etc...)
- Eventos de domínio
- Subdomínios (Bounded Contexts)
- Entidades
- Casos de uso

## Clean Architecture

DDD não tem nada a ver em como se vai implementar a app, já Clean Architecture "Arquitetura Limpa" tem totalmente relação em como se vai implementar o código da app.

Clean Architecture não toca necessariamente nas tecnologias que se vai usar.

Clean Architecture rege em desacoplamento. Cada parte do código não esteja totalmente acoplada a alguma camada externa.
