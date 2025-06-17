import { NextResponse } from 'next/server'
import { getSessionCookie } from 'better-auth/cookies'
// import { betterFetch } from '@better-fetch/fetch'

export async function middleware(req) {
  const isSession = getSessionCookie(req)
  const { pathname } = req.nextUrl
  const isSignInRoute = pathname.startsWith('/sign-in')
  const isSignUpRoute = pathname.startsWith('/sign-up')
  const isForgetPassword = pathname.startsWith('/forget-password')
  const isResetPassword = pathname.startsWith('/reset-password')

  // Redirect unauthenticated users trying to access restricted pages
  if (
    !isSession &&
    !isSignInRoute &&
    !isSignUpRoute &&
    !isForgetPassword &&
    !isResetPassword
  ) {
    return NextResponse.redirect(new URL('/sign-in', req.url))
  }

  // Redirect authenticated users who are already logged in and trying to access sign-in or sign-up pages
  if (
    isSession &&
    (isSignInRoute || isSignUpRoute || isForgetPassword || isResetPassword)
  ) {
    return NextResponse.redirect(new URL('/', req.url))
  }

  // if (isSession) {
  //   const { data: dataGymExist } = await betterFetch('/api/profile/owner/gym', {
  //     baseURL: process.env.NEXT_PUBLIC_APP_URL,
  //     headers: {
  //       cookie: req.headers.get('cookie') || '',
  //     },
  //   })
  // }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/admin/:path*',
    '/sign-in',
    '/sign-up',
    '/forget-password',
    '/reset-password',
  ],
}

// function unauthorized(req) {
//   return NextResponse.redirect(new URL('/unauthorized', req.url))
// }
