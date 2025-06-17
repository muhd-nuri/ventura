'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { CheckCircle2, ArrowLeft } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { formForgotPasswordSchema } from '../auth-schema'
import Link from 'next/link'
import { authClient } from '@/lib/auth-client'
import { useMutation } from '@tanstack/react-query'
import { useEffect, useState } from 'react'

export function FormForgetPassword() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [cooldown, setCooldown] = useState(0)
  const form = useForm({
    resolver: zodResolver(formForgotPasswordSchema),
    defaultValues: {
      email: '',
    },
  })

  // Cooldown countdown logic
  useEffect(() => {
    if (cooldown === 0) return
    const timer = setInterval(() => {
      setCooldown((prev) => prev - 1)
    }, 1000)
    return () => clearInterval(timer)
  }, [cooldown])

  async function onSubmit(values) {
    if (cooldown > 0) return // prevent resubmit if cooldown
    forgetPasswordMutation.mutate(values)
  }

  const forgetPasswordMutation = useMutation({
    mutationFn: async (values) => {
      await authClient.forgetPassword({
        email: values.email,
        redirectTo: '/reset-password',
      })
    },
    onSuccess: (data) => {
      setIsSubmitted(true)
      setCooldown(30) // disable resend for 60 seconds
      toast.success('Password reset link sent to your email.')
    },
    onError: (error) => {
      toast.error(error.message)
      setIsSubmitted(false)
    },
    onSettled: () => {
      form.reset()
    },
  })

  if (isSubmitted) {
    return (
      <main className='flex flex-col items-center justify-center min-h-[calc(100vh-10rem)]'>
        <Card className='w-[350px]'>
          <CardHeader>
            <CardTitle>Check your email</CardTitle>
            <CardDescription>
              We've sent a password reset link to your email.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Alert variant='default'>
              <CheckCircle2 className='h-4 w-4' />
              <AlertDescription>
                If you don't see the email, check your spam folder.
              </AlertDescription>
            </Alert>
          </CardContent>
          <CardFooter>
            <Button
              variant='outline'
              className='w-full'
              onClick={() => setIsSubmitted(false)}
            >
              <ArrowLeft className='mr-2 h-4 w-4' /> Back to reset password
            </Button>
          </CardFooter>
        </Card>
      </main>
    )
  }

  return (
    <div className='flex min-h-[60vh] h-full w-full items-center justify-center px-4'>
      <Card className='mx-auto w-full'>
        <CardHeader>
          <CardTitle className='text-2xl'>Forgot Password</CardTitle>
          <CardDescription>
            Enter your email address to receive a password reset link.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-8'>
              <div className='grid gap-4'>
                {/* Email Field */}
                <FormField
                  control={form.control}
                  name='email'
                  render={({ field }) => (
                    <FormItem className='grid gap-2'>
                      <FormLabel htmlFor='email'>Email</FormLabel>
                      <FormControl>
                        <Input
                          id='email'
                          placeholder='johndoe@mail.com'
                          type='email'
                          autoComplete='email'
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  className='w-full mt-4'
                  type='submit'
                  disabled={forgetPasswordMutation.isPending || cooldown > 0}
                >
                  {forgetPasswordMutation.isPending
                    ? 'Sending...'
                    : cooldown > 0
                      ? `Wait ${cooldown}s`
                      : 'Send Reset Link'}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
        <CardFooter className='flex justify-center'>
          <Link href='/sign-in'>
            <Button variant='link' className='px-0'>
              Back to sign in
            </Button>
          </Link>
        </CardFooter>
      </Card>
    </div>
  )
}
