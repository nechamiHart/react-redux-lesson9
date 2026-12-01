import { configureStore } from "@reduxjs/toolkit";
import settingsReducer from "../settings/settingsSlice.js";

export const  store = configureStore({
    reducer:{
        settings: settingsReducer
    }
})