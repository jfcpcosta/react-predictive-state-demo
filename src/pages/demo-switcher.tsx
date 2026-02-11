import { useState } from "react";
import { LocalStateDemo } from "./local-state-demo";
import { ReduxDemo } from "./redux-demo";
import { XStateDemo } from "./xstate-demo";

export function DemoSwitcher() {
	const [mode, setMode] = useState<"local" | "redux" | "xstate">("local");

	return (
		<div className="space-y-6">
			<div className="rounded-2xl border border-slate-200 bg-white p-4">
				<div className="flex items-center justify-between gap-3">
					<div className="text-sm text-slate-700">
						Motor atual: <span className="font-semibold">{mode}</span>
					</div>
					<div className="flex gap-2">
						<button
							type="button"
							className={[
								"rounded-xl px-4 py-2 text-sm font-semibold",
								mode === "local"
									? "bg-slate-900 text-white"
									: "border border-slate-200 bg-white text-slate-900",
							].join(" ")}
							onClick={() => setMode("local")}
						>
							Local
						</button>
						<button
							type="button"
							className={[
								"rounded-xl px-4 py-2 text-sm font-semibold",
								mode === "redux"
									? "bg-slate-900 text-white"
									: "border border-slate-200 bg-white text-slate-900",
							].join(" ")}
							onClick={() => setMode("redux")}
						>
							Redux
						</button>
						<button
							type="button"
							className={[
								"rounded-xl px-4 py-2 text-sm font-semibold",
								mode === "xstate"
									? "bg-slate-900 text-white"
									: "border border-slate-200 bg-white text-slate-900",
							].join(" ")}
							onClick={() => setMode("xstate")}
						>
							XState
						</button>
					</div>
				</div>
			</div>

			{mode === "local" && <LocalStateDemo />}
			{mode === "redux" && <ReduxDemo />}
			{mode === "xstate" && <XStateDemo />}
		</div>
	);
}
