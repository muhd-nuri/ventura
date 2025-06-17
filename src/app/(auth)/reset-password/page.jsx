import { FormResetPassword } from '@/features/auth/reset-password/form-reset-password'

export default async function ResetPasswordPage() {
  return (
    <div className='flex min-h-svh flex-col items-center justify-center gap-6 md:p-10 '>
      <div className='flex w-full max-w-md '>
        <FormResetPassword />
      </div>
    </div>
  )
}
