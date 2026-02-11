import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { DebugEntry } from "../components/debug-panel";
import type { Light } from "../components/traffic-light-view";

type ReduxLightState = {
	light: Light;
	lastEvent: string | null;
	history: DebugEntry[];
};

const initialState: ReduxLightState = {
	light: "red",
	lastEvent: null,
	history: [],
};

function nextLight(l: Light): Light {
	return l === "red" ? "green" : l === "green" ? "yellow" : "red";
}

const slice = createSlice({
	name: "reduxLight",
	initialState,
	reducers: {
		nextPressed(state) {
			state.lastEvent = "NEXT";
			state.history.push({ ts: Date.now(), event: "NEXT" });

			// Redux aqui é “ok”, mas repare: nada impede outras ações mal definidas depois
			state.light = nextLight(state.light);
		},
		resetPressed(state, action: PayloadAction<{ note?: string } | undefined>) {
			state.lastEvent = "RESET";
			state.history.push({
				ts: Date.now(),
				event: "RESET",
				note: action.payload?.note,
			});

			state.light = "red";
		},
		goGreenPressed(state) {
			state.lastEvent = "GO_GREEN";
			state.history.push({
				ts: Date.now(),
				event: "GO_GREEN",
				note: "FORÇAR para verde (modelo permissivo)",
			});

			// Isto é propositado: viola o workflow
			state.light = "green";
		},
	},
});

export const reduxLightActions = slice.actions;
export default slice.reducer;
