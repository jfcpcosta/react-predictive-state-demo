import { configureStore } from "@reduxjs/toolkit";
import reduxLightReducer from "./redux-light-slice";

export const store = configureStore({
	reducer: { reduxLight: reduxLightReducer },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
