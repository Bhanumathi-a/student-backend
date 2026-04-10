"use client"
import { apiClient } from "@/app/lib/apiClient"
import Image from "next/image"
import React, { useActionState } from "react"

export type LoginState = {
  error?: string
  success?: boolean
}
/* Permalink - use to edit and share this gradient: https://colorzilla.com/gradient-editor/#0085ff+0,003465+100 */
// background: radial-gradient(ellipse at center,  #0085ff 0%,#003465 100%); /* W3C, IE10+, FF16+, Chrome26+, Opera12+, Safari7+ */

const LoginPage = () => {
  const [state, LoginAction, isPending] = useActionState(
    async (prevState: LoginState, formData: FormData): Promise<LoginState> => {
      const email = formData.get("email") as string
      const password = formData.get("password") as string

      try {
        await apiClient.login(email, password)
        window.location.href = "/dashboard"
        return { success: true }
      } catch (error) {
        console.error("Error", error)
        return {
          error: error instanceof Error ? error.message : "Login Failed",
        }
      }
    },
    { success: undefined, error: undefined },
  )
  return (
    <>
      <div className='loginbg p-40'>
        <div className='loginbg  p-4'>
          <div className='bg-white w-1/2 m-auto p-2'>
            <div className='logo m-auto flex p-4 align-middle justify-center bg-white rounded-2xl w-40'>
              <Image src='/laxora.png' width={100} height={100} alt='Laxora' />
            </div>
            <h2 className='text-white'>Login</h2>
            <form action={LoginAction}>
              {state?.error && <div>{state.error}</div>}

              <div className='w-full'>
                <label htmlFor='Email' className='w-1/6 block'>
                  Email
                </label>
                <input
                  id='email'
                  type='email'
                  name='email'
                  autoComplete='email'
                  required
                  placeholder='Enter the email id'
                  className='border w-1/6'
                />
              </div>
              <div>
                <label htmlFor='password' className='w-1/6 block'>
                  Password
                </label>
                <input
                  id='password'
                  type='password'
                  name='password'
                  autoComplete='password'
                  required
                  placeholder='Enter the password'
                  className='border w-1/6'
                />
              </div>
              <button type='submit' disabled={isPending} className='border p-2'>
                {isPending ? "Signing in..." : "Sign in"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  )
}

export default LoginPage
