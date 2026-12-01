

export default function Settings(){

return (
  <div
    dir={language === "he" ? "rtl" : "ltr"}
  >
    <button
      type="button"
      onClick={handleLanguageChange}
    >change language 
      {language === "he" ? "עברית" : "English"}
    </button>

    <button type="button" onClick={handleThemeChange}>change theme
      {theme === "light" ? "Dark Mode" : "Light Mode"}
    </button>

    <div>
      <button
        type="button"
        onClick={handleResetFontSize}
        disabled={fontSize <= 10}
      >
        reset font size
      </button>

      <span> {fontSize}px </span>

      <button
        type="button"
        onClick={handleFontSizeChange}
        disabled={fontSize >= 30}
      >
        change font size
      </button>
    </div>
  </div>
);
}