import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log({ email, password });
      try {
         // Clear previous error messages
            setErrorMessage('');
      const response = await  axios.post(
        "http://localhost:3300/auth/login",
        { email, password }
      );
      console.log("var en front: response",response.data)
      localStorage.setItem("token", response.data.token);
      // guardar usuario
      localStorage.setItem("user", JSON.stringify(response.data.user));
      // If login successful, redirect to MainPage
 
            if (response.status === 200) {
                // navigate('/main');
                alert("Bienvenido 🚀");
            }
      

    } catch (err) {
      console.log(err);
      alert("Error en login");
      
            // If login failed, display error message
            setErrorMessage('Your Username and\nPassword are incorrect.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        
        <h2 className="text-2xl font-bold text-center mb-6">
          Iniciar Sesión 🔐
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Email */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Correo electrónico
            </label>
            <input
              type="email"
              placeholder="ejemplo@email.com"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Contraseña
            </label>
            <input
              type="password"
              placeholder="********"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Botón */}
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition duration-200"
          >
            Ingresar
          </button>

        </form>

        {/* Extra */}
        <p className="text-sm text-center mt-4 text-gray-500">
          ¿No tienes cuenta?{" "}
          <span className="text-blue-500 cursor-pointer hover:underline">
            Regístrate
          </span>
        </p>

      </div>
    </div>
  );
}