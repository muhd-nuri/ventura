import { betterAuth } from 'better-auth'
import { nextCookies } from 'better-auth/next-js'
import { Pool } from 'pg'
import { admin as adminPlugin } from 'better-auth/plugins'
import { ac, admin, myCustomRole, user } from './permissions'
import { resend } from './email/resend'
import { createAuthMiddleware } from 'better-auth/api'
import { reactResetPasswordEmail } from '@/components/email/reset-password'

const from = process.env.BETTER_AUTH_EMAIL || 'delivered@resend.dev'

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
})

export const auth = betterAuth({
  database: pool,
  emailVerification: {
    sendOnSignUp: true,
    autoSignInAfterVerification: true,
    async sendVerificationEmail({ user, url }) {
      await resend.emails.send({
        from,
        to: user.email,
        subject: 'Verify your email address',
        html: `<a href="${url}">Verify your email address</a>`,
      })
    },
  },
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
    async sendResetPassword({ user, url }) {
      await resend.emails.send({
        from,
        to: user.email,
        subject: 'Reset your password',
        react: reactResetPasswordEmail({
          username: user.email,
          resetLink: url,
        }),
      })
    },
  },
  socialProviders: {
    google: {
      clientId: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    },
  },
  plugins: [
    adminPlugin({
      adminRoles: ['admin', 'user'],
      ac,
      roles: {
        admin,
        user,
        myCustomRole,
      },
    }),
    nextCookies(),
  ],
  trustedOrigins: [process.env.NEXT_PUBLIC_APP_URL],
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      // https://www.better-auth.com/docs/concepts/hooks#before-hooks
      // const path = ctx.path
      // if (
      //   path === '/sign-in/email' &&
      //   !ctx.body?.email.endsWith('@example.com')
      // ) {
      //   throw new APIError('BAD_REQUEST', {
      //     message: 'Email must end with @example.com',
      //   })
      // }
    }),
  },
})
