import { configureStore } from "@reduxjs/toolkit";
import animeSlice from "../store/slices/animeSlice"


export const store =configureStore({
    reducer:{
        anime :animeSlice,
    }
})
export default store