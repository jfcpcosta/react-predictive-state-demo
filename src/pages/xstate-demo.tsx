import { useMachine } from "@xstate/react";
import { DebugPanel } from "../components/debug-panel";
import { type Light, TrafficLightView } from "../components/traffic-light-view";
import { lightMachine } from "../state/xstate-light-machine";

function stateToLight(value: unknown): Light {
	// value é "red" | "green" | "yellow"
	return String(value) as Light;
}

export function XStateDemo() {
	const [state, send] = useMachine(lightMachine);
	const light = stateToLight(state.value);

	return (
		<div className="grid gap-6 lg:grid-cols-3">
			<div className="lg:col-span-2">
				<TrafficLightView
					title="Semáforo (XState)"
					light={light}
					onNext={() => send({ type: "NEXT" })}
					onNextTwice={() => {
						send({ type: "NEXT" });
						send({ type: "NEXT" });
					}}
					onReset={() => send({ type: "RESET" })}
					onGoGreen={() => send({ type: "GO_GREEN" })}
				/>
			</div>

			<DebugPanel
				title="Debug"
				current={String(state.value)}
				lastEvent={state.context.lastEvent}
				history={state.context.history}
				engine="xstate"
			/>
		</div>
	);
}
