import { useState } from "react";
import { type DebugEntry, DebugPanel } from "../components/debug-panel";
import { type Light, TrafficLightView } from "../components/traffic-light-view";

function nextLight(l: Light): Light {
	return l === "red" ? "green" : l === "green" ? "yellow" : "red";
}

export function LocalStateDemo() {
	const [light, setLight] = useState<Light>("red");
	const [lastEvent, setLastEvent] = useState<string | null>(null);
	const [history, setHistory] = useState<DebugEntry[]>([]);

	function record(event: string, note?: string) {
		setLastEvent(event);
		setHistory((h) => [...h, { ts: Date.now(), event, note }]);
	}

	return (
		<div className="grid gap-6 lg:grid-cols-3">
			<div className="lg:col-span-2">
				<TrafficLightView
					title="Semáforo (UI base)"
					light={light}
					onNext={() => {
						record("NEXT");
						setLight((l) => nextLight(l));
					}}
					onNextTwice={() => {
						record("NEXT x2");
						setLight((l) => nextLight(l));
						setLight((l) => nextLight(l));
					}}
					onReset={() => {
						record("RESET", "voltar a RED");
						setLight("red");
					}}
					onGoGreen={() => {
						record("GO_GREEN", "FORÇAR para verde (modelo permissivo)");
						setLight("green");
					}}
				/>
			</div>

			<DebugPanel
				title="Debug"
				current={light}
				lastEvent={lastEvent}
				history={history}
				engine="local"
			/>
		</div>
	);
}
