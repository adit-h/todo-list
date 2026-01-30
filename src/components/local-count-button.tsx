import { useEffect, useState } from 'react'
import { createClientOnlyFn } from '@tanstack/react-start'
import { ClientOnly } from '@tanstack/react-router'
import { Button } from './ui/button'

export function LocalCountButton() {
  return (
    <ClientOnly fallback="Loading...">
      <ClientSection />
    </ClientOnly>
  )
}

function ClientSection() {
  const [count, setCount] = useState(loadCount)

  useEffect(() => {
    localStorage.setItem('count', count.toString())
  }, [count])

  return (
    <Button variant="outline" size="sm" onClick={() => setCount((c) => c + 1)}>
      {localStorage.getItem('count') || 0}
    </Button>
  )
}

const loadCount = createClientOnlyFn(() => {
  const savedCount = localStorage.getItem('count')
  return savedCount ? parseInt(savedCount) : 0
})