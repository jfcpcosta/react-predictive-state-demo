import { assign, setup } from "xstate";
import type { DebugEntry } from "../components/debug-panel";

type Ctx = {
	lastEvent: string | null;
	history: DebugEntry[];
};

type Ev = { type: "NEXT" } | { type: "RESET" } | { type: "GO_GREEN" };

function rec(event: string, note?: string): DebugEntry {
	return { ts: Date.now(), event, note };
}

export const lightMachine = setup({
	types: {} as { context: Ctx; events: Ev },
}).createMachine({
	id: "light",
	initial: "red",
	context: { lastEvent: null, history: [] },
	on: {
		RESET: {
			target: ".red",
			actions: assign({
				lastEvent: () => "RESET",
				history: ({ context }) => [
					...context.history,
					rec("RESET", "voltar a RED"),
				],
			}),
		},
		GO_GREEN: {
			// Sem target = sem transição. Contrato diz: "ignora".
			actions: assign({
				lastEvent: () => "GO_GREEN",
				history: ({ context }) => [
					...context.history,
					rec("GO_GREEN", "IGNORED (sem transição definida)"),
				],
			}),
		},
	},
	states: {
		red: {
			on: {
				NEXT: {
					target: "green",
					actions: assign({
						lastEvent: () => "NEXT",
						history: ({ context }) => [...context.history, rec("NEXT")],
					}),
				},
			},
		},
		green: {
			on: {
				NEXT: {
					target: "yellow",
					actions: assign({
						lastEvent: () => "NEXT",
						history: ({ context }) => [...context.history, rec("NEXT")],
					}),
				},
			},
		},
		yellow: {
			on: {
				NEXT: {
					target: "red",
					actions: assign({
						lastEvent: () => "NEXT",
						history: ({ context }) => [...context.history, rec("NEXT")],
					}),
				},
			},
		},
	},
});
