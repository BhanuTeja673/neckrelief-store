'use client'

import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Loader2, CheckCircle, X } from "lucide-react"

interface EmailSubscribeProps {
  source?: string
  className?: string
  placeholder?: string
  buttonText?: string
}

export default function EmailSubscribe({ 
  source = 'popup', 
  className = '',
  placeholder = 'Enter your email',
  buttonText = 'Subscribe'
}: EmailSubscribeProps) {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const response = await fetch('/api/subscribers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, source }),
      })

      const result = await response.json()

      if (result.success) {
        setIsSuccess(true)
        setEmail('')
        
        // Track analytics
        await fetch('/api/analytics', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            event: 'email_subscribe',
            page: '/',
            metadata: { source, email }
          })
        })
      } else {
        setError(result.error || 'Failed to subscribe')
      }
    } catch (error) {
      console.error('Subscription error:', error)
      setError('Failed to subscribe. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  if (isSuccess) {
    return (
      <Card className={`${className} border-green-200 bg-green-50`}>
        <CardContent className="flex items-center gap-3 p-4">
          <CheckCircle className="w-5 h-5 text-green-600" />
          <span className="text-green-800">Successfully subscribed! Check your email for 10% off.</span>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className={className}>
      <CardContent className="p-4">
        <form onSubmit={handleSubmit} className="flex gap-2">
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={placeholder}
            required
            className="flex-1"
          />
          <Button 
            type="submit" 
            disabled={isLoading}
            className="bg-blue-600 hover:bg-blue-700"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              buttonText
            )}
          </Button>
        </form>
        {error && (
          <p className="text-red-600 text-sm mt-2">{error}</p>
        )}
      </CardContent>
    </Card>
  )
}
