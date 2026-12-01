import { useSelector } from "react-redux"
import '../../css/button.css'

export default function Button ({englishText, hebrewText, onClick}) {
    const {language,theme,fontSize} = useSelector((store)=>store.settings)
    return(<>
    <button type="button" className={`app-button app-button--${theme}`} onClick={onClick} style={{background: theme ,color: theme,fontSize: fontSize}}> {language === "he"? hebrewText: englishText}</button>
    </>)
}