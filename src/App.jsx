import Settings from '../settings/Settings.jsx'
import '../css/App.css'
import Button from '../common/app/Button.jsx'
import List from '../common/app/List.jsx'
import Image from '../common/app/Image.jsx'


function App() {
  function handleButtonClick() {
    console.log("הכפתור ב-App נלחץ!");
  }

  return (
    <div className="app-container">
    <Settings/>
    <Button englishText="Click me" hebrewText="לחץ עלי" onClick={handleButtonClick} />
    <Image link={"./02.jpg"} englishAlt="ballon" hebrewAlt="תמונה של בלון" />
    <List englishItems={['Item 1', 'Item 2']} hebrewItems={['פריט 1', 'פריט 2']} />
    </div>
  )
}

export default App
