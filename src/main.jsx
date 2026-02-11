import React from 'react'
import ReactDOM from 'react-dom/client'
import i18n from './i18n'
import './styles/globals.css'
import App from './App'

function setHtmlLang(lng) {
  document.documentElement.setAttribute('dir', lng === 'ar' ? 'rtl' : 'ltr')
  document.documentElement.setAttribute('lang', lng === 'ar' ? 'ar' : 'en')
}
setHtmlLang(i18n.language)
i18n.on('languageChanged', setHtmlLang)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
