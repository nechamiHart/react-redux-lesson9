import { useSelector } from "react-redux"
import '../../css/Image.css'

export default function Image({link, englishAlt, hebrewAlt}) {
    const {language,theme,fontSize} = useSelector((store)=>store.settings)

    return (<>
    <img className={`app-image app-image--${theme}`} style={{border: `5px solid ${theme}`}} src={link} alt ={language=='he'?hebrewAlt: englishAlt}></img>
    </>)

}