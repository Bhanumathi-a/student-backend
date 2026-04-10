import React from "react"
import Header from "../components/layout/Header"
import { apiClient } from "../lib/apiClient"
import { getCurrentUser } from "../lib/auth"

const MainLayout = async ({ children }: { children: React.ReactNode }) => {
  const user = await getCurrentUser()
  return (
    <>
      {/* <Header user={user || null} /> */}
      <div>{children}</div>
    </>
  )
}

export default MainLayout
