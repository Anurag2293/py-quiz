import { useNavigate } from '@tanstack/react-router'
import { useMutation } from 'convex/react'
import { PlayIcon } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { api } from '../../convex/_generated/api'
import type { TrackId } from '../../convex/lib/tracks'
import { Button } from '@/components/ui/button'

export function TopicQuizButton({
  track,
  label,
  variant = 'default',
  size = 'default',
  className,
}: {
  track: TrackId
  label: string
  variant?: 'default' | 'outline'
  size?: 'default' | 'lg'
  className?: string
}) {
  const navigate = useNavigate()
  const startTopic = useMutation(api.quiz.startTopic)
  const [busy, setBusy] = useState(false)

  const onStart = async () => {
    setBusy(true)
    try {
      const id = await startTopic({ track })
      await navigate({ to: '/quiz/$quizId', params: { quizId: id } })
    } catch (e) {
      toast.error((e as Error).message)
      setBusy(false)
    }
  }

  return (
    <Button variant={variant} size={size} className={className} onClick={onStart} disabled={busy}>
      <PlayIcon data-icon="inline-start" /> {busy ? 'Starting…' : label}
    </Button>
  )
}
