import { Outlet } from "react-router"
import Header from "./components/header"

export function App() {
  return (
    <div className="min-h-svh p-6">
      <Header />
      <Outlet />
    </div>
  )
}

export default App
