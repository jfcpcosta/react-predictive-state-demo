export type Light = "red" | "green" | "yellow";

function dotClass(active: boolean, baseColor: string) {
	return [
		"h-14 w-14 rounded-full border",
		active ? baseColor : "bg-slate-100 border-slate-200",
	].join(" ");
}

export function TrafficLightView(props: {
	title: string;
	light: Light;
	onNext(): void;
	onReset(): void;
	onGoGreen(): void;
	onNextTwice(): void;
}) {
	const { title, light, onNext, onReset, onGoGreen, onNextTwice } = props;

	return (
		<div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
			<div className="border-b border-slate-100 p-5">
				<div className="text-lg font-bold text-slate-900">{title}</div>
				<div className="text-sm text-slate-600">
					3 estados. 2 eventos. Zero drama.
				</div>
			</div>

			<div className="p-5">
				<div className="flex items-center gap-6">
					<div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
						<div className="flex flex-col gap-3">
							<div
								className={dotClass(
									light === "red",
									"bg-red-600 border-red-700",
								)}
							/>
							<div
								className={dotClass(
									light === "yellow",
									"bg-amber-400 border-amber-500",
								)}
							/>
							<div
								className={dotClass(
									light === "green",
									"bg-green-600 border-green-700",
								)}
							/>
						</div>
					</div>

					<div className="space-y-3">
						<div className="text-sm text-slate-700">
							Estado atual:{" "}
							<span className="font-semibold">{light.toUpperCase()}</span>
						</div>
						<div className="flex gap-2">
							<button
								type="button"
								className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
								onClick={onNext}
							>
								NEXT
							</button>
							<button
								type="button"
								className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-50"
								onClick={onNextTwice}
								title="Simula clique duplo"
							>
								NEXT x2
							</button>
							<button
								type="button"
								className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-50"
								onClick={onReset}
							>
								RESET
							</button>
							<button
								type="button"
								className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-900 hover:bg-amber-100"
								onClick={onGoGreen}
								title="Evento inválido para este workflow"
							>
								GO_GREEN (inválido)
							</button>
						</div>
						<div className="text-xs text-slate-500">
							NEXT: RED → GREEN → YELLOW → RED
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
