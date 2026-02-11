import { useDispatch, useSelector } from "react-redux";
import { DebugPanel } from "../components/debug-panel";
import { TrafficLightView } from "../components/traffic-light-view";
import { reduxLightActions } from "../state/redux-light-slice";
import type { AppDispatch, RootState } from "../state/store";

export function ReduxDemo() {
	const dispatch = useDispatch<AppDispatch>();
	const s = useSelector((st: RootState) => st.reduxLight);

	return (
		<div className="grid gap-6 lg:grid-cols-3">
			<div className="lg:col-span-2">
				<TrafficLightView
					title="Semáforo (Redux)"
					light={s.light}
					onNext={() => dispatch(reduxLightActions.nextPressed())}
					onReset={() =>
						dispatch(reduxLightActions.resetPressed({ note: "voltar a RED" }))
					}
					onGoGreen={() => dispatch(reduxLightActions.goGreenPressed())}
				/>
			</div>

			<DebugPanel
				title="Debug"
				current={s.light}
				lastEvent={s.lastEvent}
				history={s.history}
			/>
		</div>
	);
}
