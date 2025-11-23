# Calculadora Científica

Uma calculadora científica moderna, responsiva e com tema escuro (Dark Mode), desenvolvida utilizando **HTML**, **CSS**, **Bootstrap** e **JavaScript**. O projeto apresenta um design simples inspirado em interfaces mobile e inclui funcionalidades matemáticas avançadas.

![Preview da Calculadora](./src/img/preview.png)

## Tecnologias Utilizadas

- **HTML5:** Estrutura semântica.
- **CSS3:** Estilização personalizada.
- **Bootstrap 5:** Framework para layout responsivo e componentes.
- **JavaScript:** Lógica de cálculo, manipulação do DOM e tratamento de eventos.

## Funcionalidades

### 1. Interface

- **Dark Mode:** Design visual agradável com tons de cinza escuro e botões coloridos para fácil distinção (Laranja para operadores, Verde para resultado).
- **Responsividade:** Layout adaptável via Bootstrap.
- **Feedback Visual:** Efeitos de hover e active (clique) nos botões.

### 2. Funções Matemáticas

Além das operações básicas (+, -, \*, /), a calculadora suporta:

- **Trigonometria:** Seno (`sin`), Cosseno (`cos`), Tangente (`tan`).
- **Outros:** Logaritmo (`log`), Raiz Quadrada (`√`), Potência (`^`), Constante Pi (`π`).

### 3. Usabilidade e Lógica

- **Correção Automática de Parênteses:** O script detecta se há parênteses abertos sem fechamento e os adiciona automaticamente ao calcular.
- **Tratamento de Erros:** Exibe "Erro" caso a equação seja inválida ou o resultado seja infinito.
- **Suporte a Teclado:** É possível utilizar o teclado físico para operar a calculadora.

## Atalhos do Teclado

| Tecla              | Ação                        |
| ------------------ | --------------------------- |
| `0-9` e operadores | Digitar números/símbolos    |
| `Enter`            | Calcular Resultado (=)      |
| `Backspace`        | Apagar último caractere (⌫) |
| `Escape` (Esc)     | Limpar tudo (AC)            |

## Detalhes da Implementação (Código)

A lógica de cálculo utiliza o método `eval()` com tratamentos de segurança (substituição de strings) para interpretar as funções matemáticas da biblioteca `Math` do JavaScript.

Exemplo de conversão interna:

- Usuário digita: `sin(30)`
- Código converte para: `Math.sin(30)`
