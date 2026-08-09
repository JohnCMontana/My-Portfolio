import { useCallback, useEffect, useState } from 'react'

// #region debug-point helpers
const DEBUG_URL = 'http://127.0.0.1:7777/event'
const DEBUG_SESSION = 'dap-button-broken'
const dbg = (hypothesisId, location, msg, data = {}) => {
  try {
    fetch(DEBUG_URL, {
      method: 'POST',
      body: JSON.stringify({
        sessionId: DEBUG_SESSION,
        runId: 'pre-fix',
        hypothesisId,
        location,
        msg: `[DEBUG] ${msg}`,
        data,
        ts: Date.now(),
      }),
    }).catch(() => {})
  } catch {}
}
// #endregion

const COUNTER_NAMESPACE = 'johncmontana-portfolio'
const COUNTER_KEY = 'daps'
const LOCAL_KEY = 'has_dapped'

const endpoint = {
  hit: `https://api.countapi.xyz/hit/${COUNTER_NAMESPACE}/${COUNTER_KEY}`,
  get: `https://api.countapi.xyz/get/${COUNTER_NAMESPACE}/${COUNTER_KEY}`,
}

const formatCount = (n) => new Intl.NumberFormat().format(n)

const DapButton = () => {
  const [count, setCount] = useState(null)
  const [loading, setLoading] = useState(false)
  const [hasDapped, setHasDapped] = useState(false)

  useEffect(() => {
    let cancelled = false

    const initialHasDapped = (() => {
      try {
        const raw = localStorage.getItem(LOCAL_KEY)
        // #region debug-point A:localstorage-read
        dbg('A', 'DapButton.jsx:effect', 'localStorage read', { key: LOCAL_KEY, raw, parsed: JSON.parse(raw ?? 'null') })
        // #endregion
        return Boolean(JSON.parse(raw))
      } catch (e) {
        // #region debug-point A:localstorage-read-error
        dbg('A', 'DapButton.jsx:effect', 'localStorage read error', { key: LOCAL_KEY, message: e?.message, name: e?.name })
        // #endregion
        return false
      }
    })()
    setHasDapped(initialHasDapped)

    ;(async () => {
      // #region debug-point D:get-start
      dbg('D', 'DapButton.jsx:effect', 'GET count start', { url: endpoint.get })
      // #endregion
      try {
        const res = await fetch(endpoint.get)
        const text = await res.text()
        let data = null
        try { data = JSON.parse(text) } catch {}
        // #region debug-point D:get-response
        dbg('D', 'DapButton.jsx:effect', 'GET count response', { ok: res.ok, status: res.status, data, textLen: text.length })
        // #endregion
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        if (!cancelled && typeof data?.value === 'number') {
          setCount(data.value)
        }
      } catch (e) {
        // #region debug-point D:get-error
        dbg('D', 'DapButton.jsx:effect', 'GET count error', { message: e?.message, name: e?.name })
        // #endregion
        if (!cancelled) setCount(0)
      }
    })()

    return () => {
      cancelled = true
    }
  }, [])

  const dap = useCallback(async () => {
    // #region debug-point B:disabled-state
    dbg('B', 'DapButton.jsx:dap', 'click attempt', { hasDapped, loading, now: Date.now() })
    // #endregion
    if (hasDapped || loading) return
    setLoading(true)
    try {
      // #region debug-point 1:hit-start
      dbg('1', 'DapButton.jsx:dap', 'HIT request start', { url: endpoint.hit })
      // #endregion
      const res = await fetch(endpoint.hit)
      const text = await res.text()
      let data = null
      try { data = JSON.parse(text) } catch {}
      // #region debug-point 1:hit-response
      dbg('1', 'DapButton.jsx:dap', 'HIT response', { ok: res.ok, status: res.status, data, textLen: text.length })
      // #endregion
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      if (typeof data?.value === 'number') setCount(data.value)
      setHasDapped(true)
      try {
        localStorage.setItem(LOCAL_KEY, JSON.stringify(true))
        // #region debug-point A:localstorage-write
        dbg('A', 'DapButton.jsx:dap', 'localStorage write', { key: LOCAL_KEY, value: localStorage.getItem(LOCAL_KEY) })
        // #endregion
      } catch (e) {
        // #region debug-point A:localstorage-write-error
        dbg('A', 'DapButton.jsx:dap', 'localStorage write error', { message: e?.message, name: e?.name })
        // #endregion
      }
    } catch (e) {
      // #region debug-point 1:hit-error
      dbg('1', 'DapButton.jsx:dap', 'HIT error', { message: e?.message, name: e?.name })
      // #endregion
      /* silent; keep current count, allow retry next load if localStorage didn’t persist */
    } finally {
      setLoading(false)
    }
  }, [hasDapped, loading])

  const disabled = hasDapped || loading
  // #region debug-point C:rendered-state
  dbg('C', 'DapButton.jsx:render', 'render state', { hasDapped, loading, count, disabled, computedHasDapped: typeof hasDapped === 'boolean' ? String(hasDapped) : null })
  // #endregion

  return (
    <div className="inline-flex items-center gap-2">
      <button
        type="button"
        onClick={dap}
        disabled={disabled}
        aria-disabled={disabled}
        aria-label={hasDapped ? 'You have already dapped' : 'Dap me up'}
        className={`inline-flex h-[38px] items-center justify-center rounded-[10px] border px-4 text-sm transition-all duration-200 select-none
          ${disabled
            ? 'border-white/10 bg-white/[0.03] text-white/50 cursor-not-allowed'
            : 'border-white/20 bg-white/5 text-white/90 hover:bg-white/10 hover:border-white/30 hover:scale-[1.02] active:scale-[0.98] shadow-[0_10px_30px_-18px_rgba(255,255,255,0.25)]'
          }`}
      >
        <span className="inline-flex items-center gap-1.5 leading-none">
          {hasDapped ? (
            <>
              <span>Dapped up!</span>
              <span aria-hidden="true">🤝</span>
            </>
          ) : loading ? (
            <span>Dapping…</span>
          ) : (
            <>
              <span>Dap me up!</span>
              <span aria-hidden="true">🤝</span>
            </>
          )}
        </span>
      </button>

      <span
        aria-live="polite"
        className="inline-flex h-[38px] min-w-[54px] items-center justify-center rounded-[10px] border border-white/10 bg-white/[0.03] px-3 text-xs font-medium text-white/60 tabular-nums backdrop-blur-sm"
        title="Total daps"
      >
        {count === null ? '—' : formatCount(count)}
      </span>
    </div>
  )
}

export default DapButton
