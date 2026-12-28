import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

export default function Modal({ children, onClose, panelClassName = '' }) {
  const onCloseRef = useRef(onClose)
  const [viewport, setViewport] = useState(() => ({
    height: window.visualViewport?.height || window.innerHeight,
    top: window.visualViewport?.offsetTop || 0,
  }))

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const updateViewport = () => {
      setViewport({
        height: window.visualViewport?.height || window.innerHeight,
        top: window.visualViewport?.offsetTop || 0,
      })
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onCloseRef.current?.()
    }

    updateViewport()
    document.addEventListener('keydown', handleKeyDown)
    window.addEventListener('resize', updateViewport)
    window.visualViewport?.addEventListener('resize', updateViewport)
    window.visualViewport?.addEventListener('scroll', updateViewport)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', updateViewport)
      window.visualViewport?.removeEventListener('resize', updateViewport)
      window.visualViewport?.removeEventListener('scroll', updateViewport)
    }
  }, [])

  return createPortal(
    <div
      className="fixed inset-x-0 z-[70] flex items-end justify-center sm:items-center sm:p-4"
      style={{ top: `${viewport.top}px`, height: `${viewport.height}px` }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose?.()
      }}
    >
      <div
        className="absolute inset-0 bg-neutral-950/60 backdrop-blur-sm"
        aria-hidden="true"
        onMouseDown={() => onClose?.()}
      />
      <section
        role="dialog"
        aria-modal="true"
        aria-label="Dialog"
        tabIndex={-1}
        style={{ maxHeight: `calc(${viewport.height}px - 1rem)` }}
        className={`slide-up relative z-10 w-full max-w-sm overflow-y-auto overscroll-contain rounded-t-3xl bg-white shadow-2xl outline-none sm:rounded-2xl ${panelClassName}`}
      >
        {children}
      </section>
    </div>,
    document.body
  )
}
