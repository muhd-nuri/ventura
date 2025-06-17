'use client'

import { formSignInSchema } from '../auth-schema'

import Link from 'next/link'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'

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
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { PasswordInput } from '@/components/ui/password-input'
import { useState } from 'react'
import { authClient } from '@/lib/auth-client'

export function FormSignIn({ callbackUrl }) {
  const [isLoading, setIsLoading] = useState(false)

  const form = useForm({
    resolver: zodResolver(formSignInSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })

  const signInGoogle = async () => {
    try {
      setIsLoading(true)
      await authClient.signIn.social(
        {
          provider: 'google',
          callbackURL: callbackUrl || '/admin',
        },
        {
          onSuccess: () => {
            if (callbackUrl) {
              window.location.href = callbackUrl
            } else {
              window.location.href = '/admin'
            }
            toast.success('Successfull.')
            // Redirect after successful sign-in
          },
          onError: (ctx) => {
            toast.error(ctx.error.message)
          },
        }
      )
    } catch (error) {
      toast.error('Sign-in failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  async function onSubmit(values) {
    try {
      setIsLoading(true)
      await authClient.signIn.email(
        {
          email: values.email,
          password: values.password,
          callbackURL: callbackUrl || '/admin',
          rememberMe: false,
        },
        {
          onSuccess: () => {
            if (callbackUrl) {
              window.location.href = callbackUrl
            } else {
              window.location.href = '/admin'
            }
            toast.success('Successfull.')
            // Redirect after successful sign-in
          },
          onError: (ctx) => {
            // Handle the error
            if (ctx.error.status === 403) {
              toast.error('Please verify your email address')
            } else {
              // console.log(ctx)
              toast.error(ctx.error.message)
            }
            // //you can also show the original error message
            // toast.error(ctx.error.message)
          },
        }
      )
    } catch (error) {
      toast.error('Sign-in failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className='flex min-h-[60vh] h-full w-full items-center justify-center px-4'>
      <Card className='mx-auto w-full'>
        <CardHeader>
          <CardTitle className='text-2xl'>Login</CardTitle>
          <CardDescription>
            Enter your email and password to login to your account.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-8'>
              <div className='grid gap-4'>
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
                <FormField
                  control={form.control}
                  name='password'
                  render={({ field }) => (
                    <FormItem className='grid gap-2'>
                      <div className='flex justify-between items-center'>
                        <FormLabel htmlFor='password'>Password</FormLabel>
                        <Link
                          href='/forget-password'
                          className='ml-auto inline-block text-sm underline'
                        >
                          Forgot your password?
                        </Link>
                      </div>
                      <FormControl>
                        <PasswordInput
                          id='password'
                          placeholder='******'
                          autoComplete='current-password'
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type='submit' className='w-full' disabled={isLoading}>
                  {isLoading ? 'Login...' : 'Login'}
                </Button>
                <Button
                  variant='outline'
                  className='w-full'
                  onClick={signInGoogle}
                  disabled={isLoading}
                >
                  {isLoading ? 'Login...' : 'Login with Google'}
                </Button>
              </div>
            </form>
          </Form>
          <div className='mt-4 text-center text-sm'>
            Don&apos;t have an account?{' '}
            <Link href='/sign-up' className='underline'>
              Sign up
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
