import React, { useRef, useEffect } from 'react'

const EnhancedIframe = ({
  src,
  className,
  title = 'iframe',
  frameBorder = 0,
  style = {},
  token,
  clientId,
  ...otherProps
}) => {
  const iframeRef = useRef(null)

  // 构建包含认证参数的URL
  const buildUrlWithAuth = () => {
    if (!src) return src

    if (!token) {
      console.warn(`⚠️ 未找到SSO token，无法添加到URL`)
      return src
    }

    const url = new URL(src)
    url.searchParams.set('loginToken', token)
    
    // 如果传递了 clientId，则使用传递的值，否则使用默认值 'case'
    if (clientId) {
      url.searchParams.set('clientId', clientId)
    } else {
      url.searchParams.set('clientId', 'case')
    }

    console.log('构建的URL:', url.toString())
    return url.toString()
  }

  // 处理来自iframe的消息（可选，用于其他通信）
  const handleMessage = async (event) => {
    console.log('收到iframe消息:', event.data)

    if (event.data && event.data.type === 'AUTH_ERROR') {
      console.error('iframe认证失败:', event.data.error)
     alert('iframe认证失败')
    }
  }

  // 监听来自iframe的消息（可选）
  useEffect(() => {
    window.addEventListener('message', handleMessage)

    return () => {
      window.removeEventListener('message', handleMessage)
    }
  }, [])

  return (
    <iframe
      ref={iframeRef}
      src={buildUrlWithAuth()}
      className={className}
      title={title}
      frameBorder={frameBorder}
      style={style}
      allow="cross-origin-isolated"
      credentialless="false"
      {...otherProps}
    >
      您的浏览器不支持iframe，请升级您的浏览器以便正常访问。
    </iframe>
  )
}

export default EnhancedIframe
