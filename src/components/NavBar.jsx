import React from "react";
import { NavLink } from "react-router-dom";

const NavBar = () => {
  return (
    <div className="   text-blue-900 flex flex-row text-2xl place-content-between justify-center gap-4 bg-blue-300 py-2 ">
      <NavLink className="hover:border-2" to="/">Home</NavLink>

      <NavLink className="hover:border-2 text-blue-900 " to="/pastes">Pastes</NavLink>

    </div>
  );
};
export default NavBar;
