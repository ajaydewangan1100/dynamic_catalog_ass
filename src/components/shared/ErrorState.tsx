import { AlertTriangle } from 'lucide-react'
import { Button } from '../ui/Button'

interface ErrorStateProps {
  message: string
  onRetry?: () => void
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <section className="mx-auto flex min-h-80 max-w-lg flex-col items-center justify-center gap-4 px-6 text-center">
      <div className="rounded-full bg-rose-50 p-3 text-rose-600 dark:bg-rose-950 dark:text-rose-300">
        <AlertTriangle className="h-6 w-6" />
      </div>
      <div>
        <h2 className="text-xl font-semibold text-slate-950 dark:text-white">
          Something went wrong
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          {message}
        </p>
      </div>
      {onRetry ? <Button onClick={onRetry}>Try again</Button> : null}
    </section>
  )
}
