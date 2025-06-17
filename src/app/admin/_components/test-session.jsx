'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { authClient } from '@/lib/auth-client'
import { useRouter } from 'next/navigation'

export function TestSession() {
  const router = useRouter()
  const [createError, setCreateError] = useState(null)
  const [createSuccess, setCreateSuccess] = useState(null)

  const { data: session, isPending, error, refetch } = authClient.useSession()

  async function handleCreateUser() {
    setCreateError(null)
    setCreateSuccess(null)

    try {
      const data = await authClient.admin.createUser({
        name: 'Muamar Humaidi Mubin',
        email: 'muamarhumaidi@myvc.co',
        password: 'ilen2910Mu@m',
        role: ['user'],
      })

      if (data.error) {
        setCreateError(data.error.message ?? 'Failed to create user')
      } else {
        setCreateSuccess(`User created with ID: ${data?.data?.user?.id}`)
      }
    } catch (err) {
      setCreateError(err?.message ?? 'Failed to create user')
    }
  }

  async function handleLogout() {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push('/sign-in')
        },
      },
    })
  }

  return (
    <div className='p-6 space-y-4'>
      <div className='space-x-2'>
        <Button onClick={handleCreateUser}>Add New User</Button>
        <Button onClick={handleLogout}>Logout</Button>
      </div>

      {createError && <p className='text-red-500'>{createError}</p>}
      {createSuccess && <p className='text-green-600'>{createSuccess}</p>}

      <div className='pt-4'>
        {isPending ? (
          <p>Loading session...</p>
        ) : error ? (
          <p className='text-red-500'>{error.message}</p>
        ) : session ? (
          <pre className=' p-4 rounded'>{JSON.stringify(session, null, 2)}</pre>
        ) : (
          <p>No active session.</p>
        )}
      </div>
    </div>
  )
}
