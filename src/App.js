import React from "react";
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import TaskDetails from "./pages/TaskDetails"; // ✅ new import

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Switch>
          {/* Public routes */}
          <Route path="/login" component={Login} />
          <Route path="/register" component={Register} />

          {/* Protected routes */}
          <ProtectedRoute path="/task/:id" component={TaskDetails} />  {/* ✅ Task details page */}
          <ProtectedRoute exact path="/" component={Dashboard} />
        </Switch>
      </Router>
    </AuthProvider>
  );
}

export default App;
