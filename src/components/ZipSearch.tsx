import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from '@tanstack/react-router'
import { Search } from 'lucide-react'
import { Input } from '#/components/ui/input'
import { Button } from '#/components/ui/button'
import { cn } from '#/lib/utils'

interface ZipSearchProps {
  defaultValue?: string
  compact?: boolean
}

export default function ZipSearch({
  defaultValue = '',
  compact = false,
}: ZipSearchProps) {
  const [zip, setZip] = useState(defaultValue)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const trimmed = zip.trim()

    if (!/^\d{5}$/.test(trimmed)) {
      setError('Please enter a valid 5-digit zip code.')
      return
    }

    setError('')
    navigate({ to: '/weather/$zip', params: { zip: trimmed } })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        'flex flex-col gap-2',
        compact ? 'sm:flex-row sm:items-center' : 'items-start',
      )}
    >
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--sea-ink-soft)]" />
        <Input
          type="text"
          inputMode="numeric"
          pattern="\d{5}"
          maxLength={5}
          value={zip}
          onChange={(e) => {
            setZip(e.target.value)
            if (error) setError('')
          }}
          placeholder="Enter US zip code"
          aria-label="Zip code"
          className="w-48 rounded-full border-[var(--line)] bg-[var(--surface-strong)] pl-9 pr-4 placeholder:text-[var(--sea-ink-soft)]"
        />
      </div>
      <Button
        type="submit"
        variant="outline"
        className="rounded-full border-[rgba(50,143,151,0.3)] bg-[rgba(79,184,178,0.14)] font-semibold text-[var(--lagoon-deep)] hover:bg-[rgba(79,184,178,0.24)] hover:text-[var(--lagoon-deep)]"
      >
        Get Forecast
      </Button>
      {error && (
        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{error}</p>
      )}
    </form>
  )
}
