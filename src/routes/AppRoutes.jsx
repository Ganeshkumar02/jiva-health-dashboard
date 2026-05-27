import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Dashboard from "../pages/Dashboard";
import UserDetails from "../pages/UserDetails";

function AppRoutes() {

  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Dashboard />}
        />

        <Route
          path="/user-details/:id"
          element={<UserDetails />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default AppRoutes;