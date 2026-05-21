# Projeto Clínica — Demonstração de Herança, Polimorfismo e Encapsulamento

## Objetivo

Demonstrar os conceitos de Orientação a Objetos — herança, polimorfismo e encapsulamento — aprendidos na aula de Orientação a Objetos, aplicando-os em um pequeno projeto de clínica.

## Descrição

Projeto didático que implementa classes e relações típicas de uma aplicação de clínica (por exemplo, `Pessoa`, `Paciente`, `Medico`) para ilustrar os três pilares da OOP:

- **Herança:** reutilização e extensão de comportamento por meio de `extends`.
- **Polimorfismo:** métodos sobrescritos em subclasses para comportamentos específicos.
- **Encapsulamento:** controle de acesso a propriedades com `private`/`protected` e uso de getters/setters.

## Arquivos principais

- Lógica de exemplo: [meu-projeto-clinica/src/Logica.ts](meu-projeto-clinica/src/Logica.ts)
- Lógica central (core): [src/core/LogicaClinica.ts](src/core/LogicaClinica.ts)

## O que foi demonstrado (mapa rápido)

- **Herança:** classe base `Pessoa` estendida por `Paciente` e `Medico`, compartilhando atributos e métodos comuns.
- **Polimorfismo:** métodos como `atender()` ou `calcularPagamento()` sobrescritos em subclasses para comportamentos diferentes.
- **Encapsulamento:** atributos marcados como `private`/`protected` com validação/controle via getters e setters.

## Como executar (Node + Vite)

Instalar dependências:

```bash
npm install
```

Rodar em modo desenvolvimento:

```bash
npm run dev
```

Build de produção:

```bash
npm run build
```

## Como testar os conceitos no código

- Procure por `extends` para identificar herança entre classes.
- Busque métodos com a mesma assinatura em classes diferentes para identificar polimorfismo.
- Verifique propriedades `private`/`protected` e seus getters/setters para confirmar encapsulamento.

Exemplo rápido (trecho):

```ts
class Pessoa {
  protected nome: string;
  constructor(nome: string) { this.nome = nome; }
}

class Medico extends Pessoa {
  atender() { console.log(`${this.nome} atende pacientes`); }
}
```

## Sugestões

- Adicione exemplos de execução em `meu-projeto-clinica/src/Logica.ts` para criar instâncias e mostrar comportamento no console.
- Escreva uma breve seção `Aprendizados` explicando em 1–2 frases o que você entendeu de cada conceito.

---

Se quiser, posso também commitar e empurrar (`push`) este arquivo para o repositório remoto — deseja que eu faça isso agora?
