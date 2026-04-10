import Link from "next/link"
import React from "react"

const UnauthorizedPage = () => {
  return (
    <div>
      Unauthorized access!
      <p>
        Back to <Link href='/login'> login </Link>
      </p>
    </div>
  )
}

export default UnauthorizedPage
