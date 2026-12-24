'use client'

import {
  createContext,
  CSSProperties,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { cn } from '@/libs/utils'
import { Maximize2, Minimize2, XIcon } from 'lucide-react'

const ModalFullscreenContext = createContext(false)

export function useModalFullscreen() {
  return useContext(ModalFullscreenContext)
}

type ModalProps = {
  isOpen: boolean
  onClose: () => void
  onConfirm?: () => void
  title: string
  description?: string
  children: ReactNode
  confirmText?: string
  cancelText?: string
  footer?: ReactNode
  width?: string
  height?: string
  className?: string
  isShowFullScreenToggle?: boolean
  isShowFooter?: boolean
  headerActions?: ReactNode
}

export default function Modal({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  children,
  confirmText = '확인',
  cancelText = '취소',
  footer,
  className,
  width = '540px',
  height = 'auto',
  isShowFullScreenToggle = true,
  isShowFooter = true,
  headerActions,
}: ModalProps) {
  const [isFullscreen, setIsFullscreen] = useState(false)
  const hasFixedHeight = height !== 'auto'

  useEffect(() => {
    if (!isOpen) {
      setIsFullscreen(false)
    }
  }, [isOpen])

  const contentStyle = {
    '--modal-width': isFullscreen ? '100vw' : width,
    ...(hasFixedHeight || isFullscreen
      ? { '--modal-height': isFullscreen ? '100dvh' : height }
      : {}),
  } as CSSProperties

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        showCloseButton={false}
        style={contentStyle}
        {...(!description ? { 'aria-describedby': undefined } : {})}
        className={cn(
          'bg-background inset-0 top-0 left-0 z-60 flex h-dvh w-screen max-w-none translate-x-0 translate-y-0 flex-col gap-0 overflow-hidden border-none p-0 shadow-[0_20px_50px_rgba(0,0,0,0.12)] transition-all duration-200',
          isFullscreen
            ? 'sm:top-0 sm:left-0 sm:h-dvh sm:max-h-none sm:w-screen sm:max-w-none sm:translate-x-0 sm:translate-y-0 sm:rounded-none'
            : 'sm:top-1/2 sm:left-1/2 sm:max-h-[85vh] sm:w-full sm:max-w-(--modal-width) sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-[24px]', // 토스풍 부드러운 rounded-3xl 수준 레이아웃
          hasFixedHeight || isFullscreen
            ? 'sm:h-(--modal-height)'
            : 'sm:h-auto',
          className,
        )}
      >
        <DialogHeader className="shrink-0 bg-transparent p-6 pb-2 text-left">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 flex-1 space-y-1.5">
              <DialogTitle className="text-xl leading-snug font-bold tracking-tight break-keep text-slate-900 dark:text-slate-50">
                {title}
              </DialogTitle>
              {description && (
                <DialogDescription className="text-[14px] leading-relaxed font-medium break-keep text-slate-500 dark:text-slate-400">
                  {description}
                </DialogDescription>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-0.5 text-slate-400 dark:text-slate-500">
              {headerActions}
              {isShowFullScreenToggle && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="size-8 cursor-pointer rounded-lg text-current hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-900 dark:hover:text-slate-300"
                  onClick={() => setIsFullscreen((prev) => !prev)}
                  aria-label={isFullscreen ? '전체 화면 닫기' : '전체 화면'}
                  aria-pressed={isFullscreen}
                >
                  {isFullscreen ? (
                    <Minimize2 className="size-4.5 stroke-2" />
                  ) : (
                    <Maximize2 className="size-4.5 stroke-2" />
                  )}
                </Button>
              )}
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="size-8 cursor-pointer rounded-lg text-current hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-900 dark:hover:text-slate-300"
                onClick={onClose}
                aria-label="닫기"
              >
                <XIcon className="size-4.5 stroke-2" />
              </Button>
            </div>
          </div>
        </DialogHeader>

        <ModalFullscreenContext.Provider value={isFullscreen}>
          <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-6 py-4 text-slate-700 dark:text-slate-300">
            {children}
          </div>
        </ModalFullscreenContext.Provider>

        {isShowFooter && (
          <div className="shrink-0 bg-transparent p-6">
            {footer ? (
              footer
            ) : (
              <div className="flex w-full items-center justify-end gap-2">
                <Button
                  variant="outline"
                  onClick={onClose}
                  className="h-11 cursor-pointer rounded-xl px-5 font-semibold text-slate-500 hover:bg-slate-100 hover:text-slate-700 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-200"
                >
                  {cancelText}
                </Button>
                {onConfirm && (
                  <Button
                    onClick={onConfirm}
                    className="hover:bg-primary-hover h-11 cursor-pointer rounded-xl border-none px-5 font-bold shadow-none active:scale-[0.98]"
                  >
                    {confirmText}
                  </Button>
                )}
              </div>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
