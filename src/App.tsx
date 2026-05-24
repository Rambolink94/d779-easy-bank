import { Outlet } from "react-router"
import Header from "./components/header"

export function App() {
  return (
    <div className="min-h-svh p-6">
      <Header />
      <div className="max-w-2xl mx-auto px-4">
        <Outlet />
      </div>
    </div>
  )
}

export default App
