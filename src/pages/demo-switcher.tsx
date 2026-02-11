import { useState } from "react";
import { LocalStateDemo } from "./local-state-demo";
import { ReduxDemo } from "./redux-demo";
import { XStateDemo } from "./xstate-demo";

export function DemoSwitcher() {
	const [mode, setMode] = useState<"local" | "redux" | "xstate">("redux");

	return (
		<div className="space-y-6">
			<div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
				<div className="flex flex-wrap items-start justify-between gap-4">
					<div className="space-y-1">
						<div className="text-lg font-extrabold text-slate-900">
							Demo: 3 estados, 2 eventos, 1 “evento inválido”
						</div>
						<div className="text-sm text-slate-600">
							A UI é a mesma. Só muda o motor:{" "}
							<span className="font-semibold">Local (permissivo)</span> vs{" "}
							<span className="font-semibold">Redux (permissivo)</span> vs{" "}
							<span className="font-semibold">XState (contrato)</span>.
						</div>
						<div className="mt-2 inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
							engine: {mode}
						</div>
					</div>

					<div className="flex gap-2">
						<button
							type="button"
							className={[
								"rounded-xl px-4 py-2 text-sm font-semibold transition",
								mode === "local"
									? "bg-slate-900 text-white hover:bg-slate-800"
									: "border border-slate-200 bg-white text-slate-900 hover:bg-slate-50",
							].join(" ")}
							onClick={() => setMode("local")}
						>
							Local
						</button>
						<button
							type="button"
							className={[
								"rounded-xl px-4 py-2 text-sm font-semibold transition",
								mode === "redux"
									? "bg-slate-900 text-white hover:bg-slate-800"
									: "border border-slate-200 bg-white text-slate-900 hover:bg-slate-50",
							].join(" ")}
							onClick={() => setMode("redux")}
						>
							Redux
						</button>
						<button
							type="button"
							className={[
								"rounded-xl px-4 py-2 text-sm font-semibold transition",
								mode === "xstate"
									? "bg-slate-900 text-white hover:bg-slate-800"
									: "border border-slate-200 bg-white text-slate-900 hover:bg-slate-50",
							].join(" ")}
							onClick={() => setMode("xstate")}
						>
							XState
						</button>
					</div>
				</div>

				<div className="mt-4 rounded-xl bg-slate-50 p-3 text-sm text-slate-700">
					<span className="font-semibold">Mensagem:</span> quando o workflow é
					crítico, o contrato (estados + transições) reduz estados inválidos e
					aumenta previsibilidade.
				</div>
			</div>

			{mode === "local" && <LocalStateDemo />}
			{mode === "redux" && <ReduxDemo />}
			{mode === "xstate" && <XStateDemo />}
		</div>
	);
}
