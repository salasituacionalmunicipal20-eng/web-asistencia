import { createContext, useContext, useEffect, useMemo, useState } from 'react'

/**
 * Sistema de tema global. Persiste la preferencia en localStorage y respeta
 * prefers-color-scheme del sistema en el primer arranque.
 */
const TemaCtx = createContext({ tema: 'claro', toggle: () => {}, t: temaClaro() })

function temaClaro() {
  return {
    nombre: 'claro',
    bgApp:       '#f3f6f4',
    bgPanel:     '#ffffff',
    bgSidebar:   '#263d4b',
    bgInput:     '#f3f6f4',
    bgInputAlt:  '#ffffff',
    bgHover:     '#edf2ef',
    bgTableRow:  '#ffffff',
    bgTableHead: '#f3f6f4',
    border:      '#d7e1dd',
    borderSoft:  '#edf2ef',
    text:        '#0f172a',
    textSoft:    '#4b616b',
    textMuted:   '#94a3b8',
    primario:    '#29645c',
    primarioBg:  '#e1eee9',
    exito:       '#16a34a',
    exitoBg:     '#dcfce7',
    error:       '#dc2626',
    errorBg:     '#fee2e2',
    aviso:       '#d97706',
    avisoBg:     '#fef3c7',
    info:        '#4f46e5',
    infoBg:      '#e0e7ff'
  }
}

function temaOscuro() {
  return {
    nombre: 'oscuro',
    bgApp:       '#151e26',
    bgPanel:     '#1e2b35',
    bgSidebar:   '#151e26',
    bgInput:     '#1e293b',
    bgInputAlt:  '#0f172a',
    bgHover:     '#1e293b',
    bgTableRow:  '#0f172a',
    bgTableHead: '#151e26',
    border:      '#1e293b',
    borderSoft:  '#1e293b',
    text:        '#edf2ef',
    textSoft:    '#94a3b8',
    textMuted:   '#64748b',
    primario:    '#a4d2c2',
    primarioBg:  '#223b38',
    exito:       '#4ade80',
    exitoBg:     '#14532d',
    error:       '#f87171',
    errorBg:     '#7f1d1d',
    aviso:       '#fbbf24',
    avisoBg:     '#78350f',
    info:        '#818cf8',
    infoBg:      '#3730a3'
  }
}

export function ThemeProvider({ children }) {
  const [tema, setTema] = useState(() => {
    try {
      const guardado = localStorage.getItem('tema_web_asistencia')
      if (guardado === 'oscuro' || guardado === 'claro') return guardado
    } catch { /* noop */ }
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches) return 'oscuro'
    return 'claro'
  })

  useEffect(() => {
    try { localStorage.setItem('tema_web_asistencia', tema) } catch { /* noop */ }
    document.documentElement.style.colorScheme = tema === 'oscuro' ? 'dark' : 'light'
    document.body.style.backgroundColor = tema === 'oscuro' ? '#151e26' : '#f3f6f4'
  }, [tema])

  const valor = useMemo(() => ({
    tema,
    toggle: () => setTema(t => t === 'claro' ? 'oscuro' : 'claro'),
    t: tema === 'oscuro' ? temaOscuro() : temaClaro()
  }), [tema])

  return <TemaCtx.Provider value={valor}>{children}</TemaCtx.Provider>
}

export function useTema() { return useContext(TemaCtx) }
