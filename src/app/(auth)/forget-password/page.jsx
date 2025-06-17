import { FormForgetPassword } from '@/features/auth/forget-password/form-forget-password'

export default async function ForgetPasswordPage() {
  return (
    <div className='flex min-h-svh flex-col items-center justify-center gap-6 md:p-10 '>
      <div className='flex w-full max-w-md '>
        <FormForgetPassword />
      </div>
    </div>
  )
}
