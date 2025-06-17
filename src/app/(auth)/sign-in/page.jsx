import { FormSignIn } from '@/features/auth/sign-in/form-sign-in'

export default async function SignInPage({ searchParams }) {
  const currSearchParams = await searchParams

  return (
    <div className='flex min-h-svh flex-col items-center justify-center gap-6 md:p-10 '>
      <div className='flex w-full max-w-md '>
        <FormSignIn callbackUrl={currSearchParams.callbackUrl} />
      </div>
    </div>
  )
}
