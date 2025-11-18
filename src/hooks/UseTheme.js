import { useContext } from "react";
import {ThemeContext} from '../contexts/Context'

export default function useTheme() {
    let context=useContext(ThemeContext)
    if(context === undefined){
        new Error("theme should be only use in ThemeProvider")
    }
    return context; // {theme : dark , changeTheme()}
}