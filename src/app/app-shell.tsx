import { LocalStateDemo } from "../pages/local-state-demo";

export function AppShell() {
	return (
		<div className="min-h-screen bg-slate-50 p-6">
			<div className="mx-auto max-w-5xl">
				<LocalStateDemo />
			</div>
		</div>
	);
}
