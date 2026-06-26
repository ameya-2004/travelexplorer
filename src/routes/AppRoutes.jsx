import { Routes, Route } from "react-router-dom";
import Register from "../pages/Register";
import Login from "../pages/Login";
import Logout from "../pages/Logout";
import Favorites from "../pages/Favorites";
import Home from "../pages/Home";
import Destinations from "../pages/Destinations";
import DestinationDetails from "../pages/DestinationDetails";
import AddDestination from "../pages/AddDestination";
import EditDestination from "../pages/EditDestination";
import ProtectedRoute from "./ProtectedRoute";

function AppRoutes() {
 return (
   <Routes>
     <Route
       path="/"
       element={<Home />}
     />

     <Route
       path="/destinations"
       element={<Destinations />}
     />

     <Route
       path="/destinations/:id"
       element={<DestinationDetails />}
     />

        <Route
         path="/add-destination"
         element={<ProtectedRoute><AddDestination/></ProtectedRoute>}
    />
        <Route
    path="/edit-destination/:id"
    element={<ProtectedRoute><EditDestination/></ProtectedRoute>}
    />

          
      <Route
        path="/register"
        element={<Register />}
      />

          <Route
      path="/login"
      element={<Login />}
    />

      <Route
        path="/favorites"
        element={<Favorites />}
      />
          <Route
      path="/logout"
      element={<Logout />}
    />




   </Routes>
      




 );
}

export default AppRoutes;