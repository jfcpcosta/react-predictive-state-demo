import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { Provider } from "react-redux";
import { AppShell } from "./app/app-shell";
import { store } from "./state/store";
import "./styles/global.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
	throw new Error("Root element not found");
}

createRoot(rootElement).render(
	<StrictMode>
		<Provider store={store}>
			<AppShell />
		</Provider>
	</StrictMode>,
);
