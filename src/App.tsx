import {BrowserRouter,Routes,Route } from "react-router-dom"
import Login from "./pages/Login"
import Register from "./pages/Register"
import { useEffect } from 'react';
import { useAppDispatch } from './store/hooks';
import { initializeAuth } from './store/slices/authSlice';
import Dashboard from "./pages/Dashboard";
import  ProtectedRoute  from "./components/ProtectedRoute"

function App() {

    const dispatch = useAppDispatch();
    
    useEffect(() => {
        dispatch(initializeAuth());  // Token beim Start laden
    }, []);

  return (

  <BrowserRouter>
   
     <Routes>

   <Route path="/" element={<Login/>}/>
   <Route path="/register" element={<Register/>}/>

  <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />   

     </Routes>

  </BrowserRouter>
  )
}

export default App
