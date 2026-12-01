import { useSelector } from "react-redux"
import '../../css/list.css'

export default function List({englishItems, hebrewItems}) {
    const {language,theme,fontSize} = useSelector((store)=>store.settings)

    return(<>
    <ul className={`app-list app-list--${theme}`} dir={language === "he" ? "rtl" : "ltr"} style={{color: theme,fontSize: fontSize}}>
        {language == 'he' ?hebrewItems.map((item, index) => <li key={index}>{item}</li>) : englishItems.map((item, index) => <li key={index}>{item}</li>)}
    </ul>
    </>)
}