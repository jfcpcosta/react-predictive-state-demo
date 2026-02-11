export type DebugEntry = { ts: number; event: string; note?: string };

function time(ts: number) {
	return new Date(ts).toLocaleTimeString();
}

export function DebugPanel(props: {
	title: string;
	current: string;
	lastEvent: string | null;
	history: DebugEntry[];
	engine?: "local" | "redux" | "xstate";
}) {
	const { title, current, lastEvent, history, engine } = props;

	return (
		<div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
			<div className="border-b border-slate-100 p-5">
				<div className="flex items-center justify-between gap-3">
					<div className="text-lg font-bold text-slate-900">{title}</div>
					{engine && (
						<span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
							engine: {engine}
						</span>
					)}
				</div>
				<div className="text-sm text-slate-600">
					Observabilidade para explicar o modelo.
				</div>
			</div>

			<div className="space-y-4 p-5 text-sm text-slate-700">
				<div>
					<span className="font-semibold">current:</span>{" "}
					<span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-semibold">
						{current}
					</span>
				</div>
				<div>
					<span className="font-semibold">last event:</span> {lastEvent ?? "—"}
				</div>

				<div className="rounded-xl bg-slate-50 p-3">
					<div className="mb-2 text-xs font-bold text-slate-600">history</div>
					{history.length === 0 ? (
						<div className="text-xs text-slate-500">Sem eventos ainda.</div>
					) : (
						<ul className="max-h-56 space-y-2 overflow-auto text-xs">
							{history
								.slice()
								.reverse()
								.map((h, i) => (
									<li key={`${h.ts}-${i}`} className="text-slate-700">
										<span className="text-slate-400">{time(h.ts)}</span>{" "}
										<span className="font-semibold">{h.event}</span>
										{h.note ? (
											<span className="text-slate-500"> — {h.note}</span>
										) : null}
									</li>
								))}
						</ul>
					)}
				</div>
			</div>
		</div>
	);
}
