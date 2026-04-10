"use client"

import { getCurrentUser } from "@/app/lib/auth"
import { useAuth } from "@/app/provider/AuthProvider"
import { User } from "@/app/types"
import Link from "next/link"
import { usePathname } from "next/navigation"

interface HeaderPorps {
  user: User | null
}

const Header = ({ user }: HeaderPorps) => {
  const { logout } = useAuth()
  const pathname = usePathname()
  const navigation = [
    {
      name: "Home",
      href: "/",
      show: true,
    },
    // {
    //   name: "Dashboard",
    //   href: "/dashboard",
    //   show: true,
    // },
    // {
    //   name: "Register",
    //   href: "/register",
    //   show: true,
    // },
    {
      name: "Sign in",
      href: "/login",
      show: true,
    },
  ].filter((item) => item.show)

  const getNavItemClass = (href: string) => {
    let isActive = false
    if (href === "/") {
      isActive = pathname === "/"
    } else if (href === "/dashboard") {
      isActive = pathname.startsWith(href)
    }
    return `${isActive} ? "blue" : "red"`
  }
  return (
    <header className='border p-5'>
      {/* logo */}
      <Link href='/'> Laxora</Link>
      {/* navigation */}
      <nav>
        {navigation.map((item) => (
          <Link
            href={item.href}
            key={item.name}
            className={getNavItemClass(item.href)}>
            {item.name}
          </Link>
        ))}
      </nav>
      {/* user info */}
      <div>
        {user ? (
          <>
            <h1>
              Welcome {user.name} ({user.role})
            </h1>
            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <div>Please login</div>
        )}
      </div>
    </header>
  )
}

export default Header
