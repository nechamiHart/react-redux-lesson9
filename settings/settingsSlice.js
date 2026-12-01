import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    language: "he",
    theme: "light",
    fontSize: 10,
}

const settingSlice=createSlice({
    name:"settings",
    initialState,
    reducers:{
        changeLanguage:(state,action)=>{
            state.language = state.language === "he" ? "en" : "he"
        },
        changeTheme:(state,action)=>{
            state.theme=state.theme === "light"? "dark" : "light"
        },
        changeFontsize:(state, action)=>{
            if(action.payload<=30 && action.payload>=10){
                state.fontSize = action.payload
            }
        },
        resetSettings:(state,action)=>{
            return initialState
            }
    }})

    export const{changeLanguage,changeTheme,changeFontsize,resetSettings}=settingSlice.actions

    export default settingSlice.reducer