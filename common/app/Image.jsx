export default function Image({link, englishAlt, hebrewAlt}) {
    const {language,theme,fontSize} = useSelector((store)=>store.settings)

    return (<>
    <img style={{border: `5px solid ${theme}`}} src="{link}" alt ="language=='he'?{hebrewAlt}: {englishAlt}"></img>
    </>)

}