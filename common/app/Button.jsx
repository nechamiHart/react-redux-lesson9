import { useSelector } from "react-redux"

export default function Button ({englishText, hebrewText, onClick}) {
    const {language,theme,fontSize} = useSelector((store)=>store.settings)
    return(<>
    <Button onClick={onClick} style={{background: theme }}> </Button>
    {<p style={{color: theme,fontSize: fontSize}}>language === "he"? {hebrewText}: {englishText}</p>}
    </>)
}