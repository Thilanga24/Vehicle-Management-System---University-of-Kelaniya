import { useEffect, useMemo, useRef, useState } from 'react'

const LEGACY_OWNER_ATTR = 'data-legacy-owner'

const routeMap = {
  // canonical files
  'login.html': '/login',
  'signup.html': '/signup',
  'dashbord.html': '/dashbord',
  'admin-dashboard.html': '/admin-dashboard',
  'dean-dashboard.html': '/dean-dashboard',
  'hod-dashboard.html': '/hod-dashboard',
  'lecturer-dashboard-new.html': '/lecturer-dashboard',
  'registrar-dashboard.html': '/registrar-dashboard',
  'sar-dashboard.html': '/sar-dashboard',
  'reports-analytics.html': '/reports-analytics',
  'reservation.html': '/reservation',
  'vehicle-management.html': '/vehicle-management',
  'driver-management.html': '/driver-management',
  'user-management.html': '/user-management',
  'maintenance-management.html': '/maintenance-management',
  'notifications-center.html': '/notifications-center',
  'portal.html': '/portal',

  // aliases observed in some scripts
  'lecturer-dashboard.html': '/lecturer-dashboard',
}

function rewriteLegacyLinks(html) {
  let out = html
  for (const [file, route] of Object.entries(routeMap)) {
    // Replace in JS strings and in href/src attributes
    out = out.split(file).join(route)
  }
  return out
}

function shouldSkipExternalScript(src) {
  if (!src) return false
  const normalized = String(src).toLowerCase()

  // We can include these globally in index.html if desired, but keeping them here is fine too.
  // For now, avoid duplicates across page navigations.
  if (normalized.includes('cdn.tailwindcss.com')) return true
  if (normalized.includes('chart.js')) return true

  return false
}

export default function LegacyPage({ legacyFile, title }) {
  const containerRef = useRef(null)
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')

  const legacyUrl = useMemo(() => `/legacy/${legacyFile}`, [legacyFile])

  useEffect(() => {
    let cancelled = false

    async function load() {
      setStatus('loading')
      setError('')

      // Cleanup anything previously injected for this component instance
      const owner = legacyFile
      const cleanupInjected = () => {
        // remove injected head elements
        document
          .querySelectorAll(`[${LEGACY_OWNER_ATTR}="${CSS.escape(owner)}"]`)
          .forEach((el) => el.remove())

        // clear body container
        if (containerRef.current) {
          containerRef.current.innerHTML = ''
          containerRef.current.className = ''
          containerRef.current.removeAttribute('style')
        }
      }

      cleanupInjected()

      try {
        const res = await fetch(legacyUrl, { cache: 'no-store' })
        if (!res.ok) throw new Error(`Failed to load ${legacyFile} (${res.status})`)

        let html = await res.text()
        html = rewriteLegacyLinks(html)

        const parser = new DOMParser()
        const doc = parser.parseFromString(html, 'text/html')

        const body = doc.body
        const head = doc.head

        // Apply body attrs to container so the UI matches
        if (containerRef.current) {
          containerRef.current.className = body.getAttribute('class') || ''
          const bodyStyle = body.getAttribute('style')
          if (bodyStyle) containerRef.current.setAttribute('style', bodyStyle)
          containerRef.current.innerHTML = body.innerHTML
        }

        // Inject head styles/links
        const headNodes = Array.from(head.querySelectorAll('style, link[rel="stylesheet"], link[rel="icon"], script'))
        for (const node of headNodes) {
          if (node.tagName.toLowerCase() === 'script') {
            const src = node.getAttribute('src')
            if (src && shouldSkipExternalScript(src)) continue
          }

          const clone = document.createElement(node.tagName)
          for (const attr of node.getAttributeNames()) {
            clone.setAttribute(attr, node.getAttribute(attr) ?? '')
          }
          clone.setAttribute(LEGACY_OWNER_ATTR, owner)

          if (node.tagName.toLowerCase() === 'style') {
            clone.textContent = node.textContent || ''
          }

          if (node.tagName.toLowerCase() === 'script') {
            // Preserve inline script content
            if (!node.getAttribute('src')) {
              clone.textContent = node.textContent || ''
            }
          }

          document.head.appendChild(clone)
        }

        // Inject body scripts last (so DOM exists)
        const bodyScripts = Array.from(body.querySelectorAll('script'))
        for (const scriptNode of bodyScripts) {
          const newScript = document.createElement('script')
          for (const attr of scriptNode.getAttributeNames()) {
            newScript.setAttribute(attr, scriptNode.getAttribute(attr) ?? '')
          }
          newScript.setAttribute(LEGACY_OWNER_ATTR, owner)

          const src = scriptNode.getAttribute('src')
          if (src) {
            if (shouldSkipExternalScript(src)) continue
          } else {
            newScript.textContent = scriptNode.textContent || ''
          }

          // Append to container so page-scoped scripts are removed on cleanup
          containerRef.current?.appendChild(newScript)
        }

        if (!cancelled) {
          document.title = title || legacyFile
          setStatus('ready')
        }
      } catch (e) {
        if (!cancelled) {
          setStatus('error')
          setError(e?.message || 'Failed to load page')
        }
      }

      return () => cleanupInjected()
    }

    const cleanupPromise = load()

    return () => {
      cancelled = true
      // best-effort cleanup if load finished
      Promise.resolve(cleanupPromise).then((cleanup) => {
        if (typeof cleanup === 'function') cleanup()
      })
    }
  }, [legacyFile, legacyUrl, title])

  if (status === 'error') {
    return (
      <div style={{ minHeight: '100vh', padding: 24, color: '#fff', background: '#0f172a' }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Failed to load page</h1>
        <div style={{ opacity: 0.85 }}>{error}</div>
        <div style={{ marginTop: 12, opacity: 0.75, fontSize: 13 }}>
          Expected file: <code>{legacyUrl}</code>
        </div>
      </div>
    )
  }

  // During loading, render the container so Tailwind/classnames apply quickly once injected.
  return (
    <>
      {status === 'loading' ? (
        <div style={{ position: 'fixed', inset: 0, display: 'grid', placeItems: 'center', background: '#0f172a', color: '#fff', zIndex: 9999 }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ width: 34, height: 34, borderRadius: 9999, border: '3px solid rgba(255,255,255,.2)', borderTopColor: 'rgba(59,130,246,.9)', margin: '0 auto 10px', animation: 'spin .9s linear infinite' }} />
            <div style={{ fontWeight: 700 }}>Loading…</div>
            <div style={{ fontSize: 12, opacity: 0.8, marginTop: 6 }}>{legacyFile}</div>
          </div>
        </div>
      ) : null}
      <div ref={containerRef} />
      <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
    </>
  )
}
