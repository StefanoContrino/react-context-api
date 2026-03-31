import { BrowserRouter, Route, Routes } from 'react-router-dom'
import DefaultLayout from '../layouts/DefaultLayout'
import HomePage from '../pages/HomePage'
import About from "../pages/About"
import Products from "../pages/Products"
import ProductsDetails from "../pages/ProductsDetails"
import { BudgetProvider } from '../contexts/BudgetContext'

function App() {

  return (
    <>
      <BudgetProvider>
        <BrowserRouter>
          <Routes>

            <Route Component={DefaultLayout}>
              <Route path='/' Component={HomePage}></Route>
              <Route path='/About' Component={About}></Route>
              <Route path='/Products' Component={Products}></Route>
              <Route path="/ProductsDetails/:id" Component={ProductsDetails} />
            </Route>

          </Routes>
        </BrowserRouter>
      </BudgetProvider>
    </>
  )
}

export default App
