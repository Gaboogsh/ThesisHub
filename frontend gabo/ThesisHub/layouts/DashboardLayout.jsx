import React, { useContext } from "react";
import { UserContext } from "../../context/userContext";
import Navbar from "../Navbar";   // Adjust the path if needed
import SideMenu from "../SideMenu"; // Adjust the path if needed

const DashboardLayout = ({ children, activeMenu }) => {
  const { user } = useContext(UserContext);

  return (
    <div className="">
      <Navbar activeMenu={activeMenu} />
      {user && (
        <div className="flex">
          <div className="max-[1080px]:hidden">
            <SideMenu activeMenu={activeMenu} />
          </div>
          <div className="grow mx-5">{children}</div>
        </div>
      )}
    </div>
  );
};

export default DashboardLayout;
