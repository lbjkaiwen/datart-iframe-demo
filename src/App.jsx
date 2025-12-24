import { useMemo, useState } from 'react'
import './App.css'
import EnhancedIframe from './components/EnhancedIframe.jsx'

function App() {
  const [urlInput, setUrlInput] = useState('https://example.com')
  const [tokenInput, setTokenInput] = useState('')
  const [clientIdInput, setClientIdInput] = useState('')
  const [iframeUrl, setIframeUrl] = useState('https://example.com')
  const [iframeToken, setIframeToken] = useState('')
  const [iframeClientId, setIframeClientId] = useState('')

  const normalizedUrl = useMemo(() => {
    if (!iframeUrl) return ''
    try {
      return new URL(iframeUrl).toString()
    } catch {
      if (!iframeUrl.startsWith('http://') && !iframeUrl.startsWith('https://')) {
        try {
          return new URL(`https://${iframeUrl}`).toString()
        } catch {
          return iframeUrl
        }
      }
      return iframeUrl
    }
  }, [iframeUrl])

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmedUrl = urlInput.trim()
    const trimmedToken = tokenInput.trim()
    const trimmedClientId = clientIdInput.trim()

    if (trimmedUrl) {
      setIframeUrl(trimmedUrl)
    }
    setIframeToken(trimmedToken)
    setIframeClientId(trimmedClientId)
  }

  const handleReset = () => {
    setUrlInput('https://example.com')
    setTokenInput('')
    setClientIdInput('')
    setIframeUrl('https://example.com')
    setIframeToken('')
    setIframeClientId('')
  }

  return (
    <div className="app">
      <header className="app__header">
        <h1>Enhanced Iframe Demo</h1>
        <p>外层传递 URL 与 Token，iframe 自动接收并展示目标页面</p>
      </header>

      <main className="app__main">
        <section className="app__controls">
          <form className="app__form" onSubmit={handleSubmit} onReset={handleReset}>
            <div className="app__field">
              <label htmlFor="url-input">目标地址</label>
              <input
                id="url-input"
                name="url"
                type="url"
                placeholder="https://example.com"
                value={urlInput}
                onChange={(event) => setUrlInput(event.target.value)}
                required
                autoComplete="url"
                inputMode="url"
              />
            </div>
            <div className="app__field">
              <label htmlFor="token-input">登录 Token（可选）</label>
              <input
                id="token-input"
                name="token"
                type="text"
                placeholder="例如：eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                value={tokenInput}
                onChange={(event) => setTokenInput(event.target.value)}
                autoComplete="off"
              />
            </div>
            <div className="app__field">
              <label htmlFor="clientId-input">Client ID（可选）</label>
              <input
                id="clientId-input"
                name="clientId"
                type="text"
                placeholder="例如：case"
                value={clientIdInput}
                onChange={(event) => setClientIdInput(event.target.value)}
                autoComplete="off"
              />
            </div>
            <div className="app__actions">
              <button type="submit">加载页面</button>
              <button type="reset" className="app__button-secondary">
                重置
              </button>
            </div>
          </form>
          <div className="app__meta">
            <span>当前 iframe 地址：</span>
            <code>{normalizedUrl || '未设置'}</code>
          </div>
          <div className="app__meta">
            <span>Token 已传递：</span>
            <code>{iframeToken ? `${iframeToken.slice(0, 12)}…` : '无'}</code>
          </div>
          <div className="app__meta">
            <span>Client ID 已传递：</span>
            <code>{iframeClientId || '无（将使用默认值 case）'}</code>
          </div>
        </section>

        <section className="app__iframe-section">
          <div className="app__iframe-wrapper">
            <EnhancedIframe
              src={normalizedUrl}
              token={iframeToken || undefined}
              clientId={iframeClientId || undefined}
              className="app__iframe"
              allow="clipboard-read; clipboard-write; fullscreen"
            />
          </div>
        </section>
      </main>

      <footer className="app__footer">
        <span>React + Vite Demo · EnhancedIframe</span>
      </footer>
    </div>
  )
}

export default App
