# Gestão de Estados Preditiva com XState vs Redux — Demo Minimalista (3 Estados)

Este repositório contém uma demo **muito simples** para mostrar, de forma visual e objetiva, a diferença entre:

- **Redux** (abordagem permissiva e orientada a “estado como dados”)
- **XState** (abordagem orientada a “estado como comportamento”, com **contrato explícito**)

O exemplo é um **semáforo** com **3 estados** (RED → GREEN → YELLOW → RED), um **painel de debug** ao lado e um conjunto pequeno de eventos para demonstrar previsibilidade, restrições e observabilidade.

---

## O que esta demo pretende provar

1) **Workflows são comportamento**, não apenas dados.  
2) Quando o modelo é permissivo, é fácil introduzir comportamentos inválidos.  
3) Quando o modelo é um contrato (máquina de estados), o sistema torna-se previsível por design.

---

## Stack

- React + TypeScript
- TailwindCSS
- Redux Toolkit + React Redux
- XState + @xstate/react

---

## Como executar

### Pré-requisitos
- Node.js 18+ (recomendado)
- npm (ou pnpm/yarn)

### Instalar dependências
```bash
npm install
```

### Executar em modo desenvolvimento
```bash
npm run dev
```

Abre o URL que o Vite indicar (normalmente `http://localhost:3000`).

### Build de produção
```bash
npm run build
npm run preview
```

## Como usar a demo (no browser)

No topo tens um seletor para alternar o motor:
- **Redux** (permissivo)
- **XState** (contrato)

A UI é a mesma. Só muda "o cérebro".

### Botões
- NEXT
  Avança no ciclo normal do semáforo:
  `RED → GREEN → YELLOW → RED`
- NEXT x2
  Simula clique duplo (dois eventos `NEXT` seguidos).
- RESET
  Volta sempre a `RED`.
- GO_GREEN (inválido)
  Evento propositadamente “fora do contrato” do semáforo (forçar verde a partir de qualquer estado).
  Serve para mostrar como cada abordagem lida com eventos que não deviam produzir efeitos.

### Painel de Debug
À direita vês:

- `engine` (redux/xstate)
- `current` (estado atual)
- `last event`
- `history` (linha temporal dos eventos e notas)

---

## O que observar (diferenças que interessam)
1) Evento inválido
- **Redux:** o evento pode ser aceite e alterar o estado (modelo permissivo).
- **XState:** o evento é recebido mas não produz transição (não existe no contrato), podendo ser registado como ignorado.

2) "NEXT x2"
- **XState:** transições determinísticas e consistentes.
- **Redux:** dependendo de como a lógica é implementada (especialmente quando parte sai do reducer), é fácil introduzir comportamento incorreto.

>Nota: nesta demo, alguns comportamentos no modo Redux podem estar intencionalmente permissivos para fins pedagógicos. 

--- 

## Estrutura do projeto
```bash
src/
  components/
    traffic-ligh-view.tsx       # UI do semáforo (agnóstica ao motor)
    debug-panel.tsx             # UI do painel de debug (agnóstica ao motor)
  pages/
    redux-demo.tsx              # Liga UI ao Redux
    xstate-demo.tsx             # Liga UI ao XState
    demo-switcher.tsx           # Toggle Redux vs XState
  state/
    redux-light-slice.ts        # Slice Redux (estado + reducers)
    redux-thunks.ts             # Thunks (opcional/para efeitos de demo)
    store.ts                    # Store Redux
    xstate-light-machine.ts     # Máquina XState (contrato)
```
---

## Porque é que este exemplo é tão simples?

Porque a ideia não é mostrar “mais features”.
É mostrar **diferenças de modelação** sem ruído:
- 3 estados
- 2 eventos válidos
- 1 evento inválido (para testar o contrato)
- debug visível
Quando o exemplo é simples, o modelo fica óbvio.

---

## Apresentação

<iframe style="border: 1px solid rgba(0, 0, 0, 0.1);" width="800" height="450" src="https://embed.figma.com/slides/TG1wRM14n1dLBbPDvRLPDw/Gest%C3%A3o-de-Estado-Preditiva-em-Aplica%C3%A7%C3%B5es-Frontend?node-id=7-1144&embed-host=share" allowfullscreen></iframe>

---

## Licença

Este projeto é disponibilizado sob a **licença MIT**.  
Consulta o ficheiro `LICENSE` na raiz do repositório para o texto integral.

--- 

## Créditos / Referências rápidas
- Redux Toolkit (documentação oficial): https://redux-toolkit.js.org/
- XState (documentação oficial): https://stately.ai/docs/xstate
- Statecharts (conceito): https://stately.ai/docs/statecharts