import { Outlet } from "react-router"
import Header from "./components/header"

export function App() {
  return (
    <div className="min-h-svh p-6 relative">
      <Header />
      <div className="max-w-2xl mx-auto px-4">
        <Outlet />
      </div>
      <div className="absolute bottom-0 right-0 m-2">
        <p className="text-secondary">Site by: Knight Steele - 2026</p>
      </div>
    </div>
  )
}

export default App
