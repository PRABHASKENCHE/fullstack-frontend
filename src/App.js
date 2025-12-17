import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import Navbar from "./components/Navbar"
import Login from "./components/Login"
import Register from "./components/Register"
import SnippetList from "./components/SnippetList"
import SnippetForm from "./components/SnippetForm"
import ProtectedRoute from "./components/ProtectedRoute"

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <SnippetList />
            </ProtectedRoute>
          }
        />

        <Route
          path="/create-snippet"
          element={
            <ProtectedRoute>
              <SnippetForm />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-snippets"
          element={
            <ProtectedRoute>
              <SnippetList isPrivate />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
