
import { useSelector ,useDispatch} from "react-redux";
import {changeLanguage, changeTheme, changeFontSize, resetSettings} from "./settingsSlice.js"

export default function Settings(){
    const {language,theme,fontSize} = useSelector((store)=>store.settings)

    const dis = useDispatch()


return (
  <div
    dir={language === "he" ? "rtl" : "ltr"}
  >
    <button
      type="button"
      onClick={()=>dispatch(changeLanguage())}
    >change language 
      {language === "he" ? "עברית" : "English"}
    </button>

    <button type="button" onClick={()=>{dis(changeTheme())}}>change theme
      {theme === "light" ? "Dark Mode" : "Light Mode"}
    </button>

    <div>
      <button
        type="button"
        onClick={()=>{dis(changeFontSize(fontSize+1))}}
        disabled={fontSize <= 10 || fontSize >= 30}
      >
        change font size
      </button>

      <span> {fontSize}px </span>

      <button
        type="button"
        onClick={()=>{dis(resetSettings())}}
      >
        reset all settings
      </button>
    </div>
  </div>
);
}