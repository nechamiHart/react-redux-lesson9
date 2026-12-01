import { useSelector } from "react-redux"

export default function List({englishItems, hebrewItems}) {
    const {language,theme,fontSize} = useSelector((store)=>store.settings)

    return(<>
    <ul style={{color: theme,fontSize: fontSize}}>
        {language == 'he' ?hebrewItems.map((item, index) => <li key={index}>{item}</li>) : englishItems.map((item, index) => <li key={index}>{item}</li>)}
    </ul>
    </>)
}