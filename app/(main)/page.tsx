import React from "react"

const Home = () => {
  const user = false
  const role = "admin"
  return (
    <>
      <h2>Dashboard layout will come here</h2>
      {user ? (
        <div>
          Welcome back {user}, You have logged in as {role}
        </div>
      ) : (
        <div>Please login</div>
      )}
    </>
  )
}

export default Home
