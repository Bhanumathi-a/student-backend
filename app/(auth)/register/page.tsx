"use client"
import { apiClient } from "@/app/lib/apiClient"
import React, { useActionState } from "react"

export type RegisterState = {
  error?: string
  success?: boolean
}

const RegisterPage = () => {
  const [state, registerAction, isPending] = useActionState(
    async (
      prevState: RegisterState,
      formData: FormData,
    ): Promise<RegisterState> => {
      const name = formData.get("name") as string
      const email = formData.get("email") as string
      const password = formData.get("password") as string

      try {
        await apiClient.register({
          name,
          email,
          password,
        })
        window.location.href = "/dashboard"
        return { success: true }
      } catch (error) {
        console.error("Error", error)
        return {
          error: error instanceof Error ? error.message : "Registation Failed",
        }
      }
    },
    { success: undefined, error: undefined },
  )
  return (
    <>
      <h2>Register</h2>
      <form action={registerAction}>
        {state?.error && <div>{state.error}</div>}
        <div>
          <label htmlFor='name' className='w-1/6 block'>
            Name
          </label>
          <input
            id='name'
            type='text'
            name='name'
            autoComplete='Name'
            required
            placeholder='Enter the full name'
            className='border w-1/6'
          />
        </div>
        <div>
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
          {isPending ? "Creating account..." : "Create account"}
        </button>
      </form>
    </>
  )
}

export default RegisterPage
