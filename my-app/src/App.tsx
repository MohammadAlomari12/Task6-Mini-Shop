import './App.css'
import { Navigate, Route, Routes } from "react-router";
import MiniShop_MainPage from './component/MiniShop_MainPage'
import ProductDetailsPage from './component/pages/product_details_page'

function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<MiniShop_MainPage />} />
        <Route path="/products" element={<ProductDetailsPage />} />
        <Route path="/products/:id" element={<ProductDetailsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  )
}

export default App
