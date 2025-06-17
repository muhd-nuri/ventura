import { FormSignUp } from '@/features/auth/sign-up/form-sign-up'

export default function SignUpPage() {
  return (
    <div className='flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10 '>
      <div className='flex w-full max-w-md '>
        <FormSignUp />
      </div>
    </div>
  )
}
