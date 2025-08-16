import React, { useEffect, useState } from "react";
import { RxHamburgerMenu } from "react-icons/rx";

const Navbar = () => {
  const [navbar, setNavbar] = useState([
    "Home",
    "About",
    "Project",
    "Portfolio",
    "Contact",
  ]);

  const [active, setActive] = useState(false);

  useEffect(() => {
    // addNavbar();
  }, []);

  return (
    <>
      <div className="bg-slate-600 w-full min-h-screen flex">
        {/* <div
          className={`bg-red-500 flex w-full h-1/4  justify-between ${
            active ? "flex-col md:flex-row" : "flex-col md:flex-row"
          } `}
        >
          <div className="md:hidden flex w-full justify-end">
            <RxHamburgerMenu
              onClick={() => {
                setActive(!active);
              }}
            />
          </div>
          {navbar?.map((ohim) => {
            return (
              <div className={`${active ? "flex" : "hidden"} md:flex`}>
                {ohim}
              </div>
            );
          })}
          {/* <button
              className="bg-blue-500 w-10 h-10  "
              onClick={() => setActive(!active)}
            >
              {active ? "Aktif" : "Tidak Active"}
            </button> 
        </div> */}
  
      </div>
    </>
  );
};
export default Navbar;
