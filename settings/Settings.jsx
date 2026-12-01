import '../css/setting.css'
import { useSelector ,useDispatch} from "react-redux";
import {changeLanguage, changeTheme, changeFontsize, resetSettings} from "./settingsSlice.js"

export default function Settings(){
    const {language,theme,fontSize} = useSelector((store)=>store.settings)

    const dis = useDispatch()


return (
  <div className="settings-panel"
    dir={language === "he" ? "rtl" : "ltr"}
  >
    <button className="settings-btn"
      type="button"
      onClick={()=>dis(changeLanguage())}
    >change language 
      {language === "he" ? "עברית" : "English"}
    </button>

    <button className="settings-btn" type="button" onClick={()=>{dis(changeTheme())}}>change theme
      {theme === "light" ? "Dark Mode" : "Light Mode"}
    </button>

    <div>
      <button className="settings-btn"
        type="button"
        onClick={()=>{dis(changeFontsize(fontSize+1))}}
        disabled={fontSize < 10 || fontSize >= 30}
      >
        change font size
      </button>

      <span className="settings-font-value"> {fontSize}px </span>

      <button className="settings-btn"
        type="button"
        onClick={()=>{dis(resetSettings())}}
      >
        reset all settings
      </button>
    </div>
  </div>
);
}