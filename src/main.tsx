import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import { ThemeProvider } from "@/components/theme-provider.tsx"
import { createBrowserRouter, RouterProvider } from "react-router"
import App from "./App.tsx"
import { Toaster } from "./components/ui/sonner.tsx"
import { TooltipProvider } from "./components/ui/tooltip.tsx"
import "./index.css"
import AccountManagement from "./pages/account-management.tsx"
import BillPayment from "./pages/bill-payment.tsx"
import CustomerSupport from "./pages/customer-support.tsx"
import FundTransfer from "./pages/fund-transfer.tsx"

const router = createBrowserRouter([
    {
        path: '/',
        Component: App,
        children: [
            { index: true, Component: AccountManagement },
            { path: 'bill-payment', Component: BillPayment },
            { path: 'fund-transfer', Component: FundTransfer },
            { path: 'customer-support', Component: CustomerSupport },
        ]
    }
])

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
        <TooltipProvider>
            <RouterProvider router={router} />
            <Toaster  />
        </TooltipProvider>
    </ThemeProvider>
  </StrictMode>
)
