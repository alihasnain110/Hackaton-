import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
// import AddTrainer from "./pages/add-trainer";
import ProtectedRoute from "./protectet-route";
// import Ali from "./pages/add-student";
import Ali from "./pages/projectpage";

const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="login" element={<Login /> } />
        <Route path="signup" element={<Signup />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
        <Route path="projectpage" element={
          <ProtectedRoute>
            <Ali />
          </ProtectedRoute>
        } />
        {/* Uncomment the following lines if you have these components */}
        {/* <Route path="add-student" element={
          <ProtectedRoute>
<Ali/>
          </ProtectedRoute>
          
          } />
        <Route path="add-trainer" element={
          <ProtectedRoute>
<AddTrainer />
          </ProtectedRoute>
          } /> */}
      </Routes>
    </BrowserRouter>
  );
};

export default Router;
