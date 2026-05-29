import { useState, useEffect, useCallback } from 'react'
import PropTypes from 'prop-types'
import { ChallengeScreen } from './challenge-screen'

const COOKIE_NAME = 'nolix_verified'
const COOKIE_MAX_AGE = 3600
const CHALLENGE_DURATION = 4000

function generateRayId () {
  const chars = '0123456789abcdef'
  let result = ''

  for (let i = 0; i < 16; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }

  return result
}

function getCookie (name) {
  if (typeof document === 'undefined') return null

  const cookies = document.cookie.split(';')

  for (let i = 0; i < cookies.length; i++) {
    const cookie = cookies[i].trim()

    if (cookie.startsWith(name + '=')) {
      return cookie.substring(name.length + 1)
    }
  }

  return null
}

function setCookie (name, value, maxAge) {
  document.cookie = `${name}=${value}; path=/; max-age=${maxAge}; SameSite=Lax`
}

function runBrowserChallenge () {
  const canvas = document.createElement('canvas')
  const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
  const renderer = gl ? gl.getParameter(gl.RENDERER) : 'unknown'

  const checks = {
    hasLocalStorage: !!window.localStorage,
    hasSessionStorage: !!window.sessionStorage,
    hasCookies: navigator.cookieEnabled,
    hasWebGL: !!gl,
    renderer: renderer,
    languages: navigator.languages ? navigator.languages.join(',') : navigator.language,
    platform: navigator.platform,
    screenRes: `${screen.width}x${screen.height}`,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    touchSupport: 'ontouchstart' in window || navigator.maxTouchPoints > 0
  }

  let hash = 0
  const str = JSON.stringify(checks)

  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash
  }

  return Math.abs(hash).toString(16)
}

export const NolixProtect = ({ children }) => {
  const [isVerified, setIsVerified] = useState(null)
  const [status, setStatus] = useState('checking')
  const [progress, setProgress] = useState(0)

  const startChallenge = useCallback(() => {
    const rayId = generateRayId()
    const rayEl = document.getElementById('nolix-ray-id')

    if (rayEl) rayEl.textContent = rayId

    const startTime = Date.now()
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime
      const pct = Math.min((elapsed / CHALLENGE_DURATION) * 100, 100)

      setProgress(pct)

      if (elapsed >= CHALLENGE_DURATION) {
        clearInterval(interval)

        const token = runBrowserChallenge()

        setCookie(COOKIE_NAME, token, COOKIE_MAX_AGE)
        setStatus('verified')

        setTimeout(() => {
          setIsVerified(true)
        }, 800)
      }
    }, 50)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const existing = getCookie(COOKIE_NAME)

    if (existing) {
      setIsVerified(true)
      return
    }

    setIsVerified(false)
  }, [])

  useEffect(() => {
    if (isVerified === false) {
      return startChallenge()
    }
  }, [isVerified, startChallenge])

  if (isVerified === null) return null
  if (isVerified) return children

  return <ChallengeScreen status={status} progress={progress} />
}

NolixProtect.propTypes = {
  children: PropTypes.node.isRequired
}
