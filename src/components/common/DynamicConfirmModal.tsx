import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { ReactNode } from 'react'
import { cn } from '@/libs/utils'

type DynamicConfirmModalProps = {
  trigger?: ReactNode
  isOpen: boolean
  onCancel?: () => void
  variant?: 'default' | 'destructive'
  title: string
  content: string | ReactNode
  actionText?: string
  cancelText?: string
  onConfirm: () => void
  isLoading?: boolean
}

export default function DynamicConfirmModal({
  trigger,
  isOpen,
  onCancel,
  variant = 'default',
  title,
  content,
  actionText = '확인',
  cancelText = '취소',
  onConfirm,
  isLoading = false,
}: DynamicConfirmModalProps) {
  const actionButtonClassName = cn(
    'h-11 w-full cursor-pointer rounded-xl border-0 font-semibold shadow-none transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50',
    variant === 'default'
      ? 'bg-primary text-primary-foreground enabled:hover:bg-primary-hover enabled:hover:text-primary-foreground focus-visible:ring-primary/50'
      : 'bg-red-600 text-white enabled:hover:bg-red-700 enabled:hover:text-white focus-visible:ring-red-500',
  )

  const handleCancel = () => {
    if (onCancel) onCancel()
  }

  return (
    <AlertDialog
      open={isOpen}
      onOpenChange={(next) => {
        if (!next) handleCancel()
      }}
    >
      {trigger && <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>}

      <AlertDialogContent
        size="sm"
        className="border-border/60 max-w-[360px] gap-0 rounded-3xl border p-6 shadow-xl ring-0"
      >
        <div className="space-y-5">
          <div className="space-y-2 text-left">
            <AlertDialogTitle className="text-foreground text-lg leading-snug font-bold tracking-tight">
              {title}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-muted-foreground text-sm leading-relaxed font-normal whitespace-pre-line">
              {content}
            </AlertDialogDescription>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <AlertDialogCancel
              disabled={isLoading}
              onClick={handleCancel}
              variant="outline"
              className="border-border bg-background text-foreground enabled:hover:bg-border/50 enabled:hover:text-foreground h-11 w-full rounded-xl font-semibold shadow-none"
            >
              {cancelText}
            </AlertDialogCancel>

            <AlertDialogAction
              variant={variant === 'default' ? 'default' : 'ghost'}
              onClick={onConfirm}
              disabled={isLoading}
              className={actionButtonClassName}
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="h-4 w-4 animate-spin text-current"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  처리 중...
                </span>
              ) : (
                actionText
              )}
            </AlertDialogAction>
          </div>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  )
}
