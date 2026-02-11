import type { Light } from "../components/traffic-light-view";
import { reduxLightActions } from "./redux-light-slice";
import type { AppDispatch, RootState } from "./store";

function nextLight(l: Light): Light {
	return l === "red" ? "green" : l === "green" ? "yellow" : "red";
}

// BUG PROPOSITADO: calcula duas vezes a partir do MESMO snapshot.
export const nextTwiceBugThunk =
	() => (dispatch: AppDispatch, getState: () => RootState) => {
		const before = getState().reduxLight.light;

		dispatch(reduxLightActions.nextPressed());

		// “pensamento errado”: aplicar mais um passo com base no 'before' em vez do estado atual
		const wrongSecond = nextLight(before);

		dispatch(
			reduxLightActions.resetPressed({
				note: `BUG: second step computed from snapshot (${before} -> ${wrongSecond})`,
			}),
		);

		dispatch(reduxLightActions.goGreenPressed());
	};
