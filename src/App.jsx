import viteLogo from "/vite.svg";
import "./App.css";
import { HiEllipsisHorizontal } from "react-icons/hi2";
import Navbar from "./components/navbar";
import logo from "./assets/logo.png";
import { useEffect, useState } from "react";

function App() {
  const [active, setActive] = useState(""); 

  useEffect(() => {
    console.log("Active:", active);
  }, [active]);

  const isHidden = (q) => (active !== q ? "hidden" : "");

  return (
    <div className="h-screen w-full flex items-center justify-center bg-gray-100">
      <div className="flex w-1/4 h-full flex-col justify-between">
        <div className="h-full flex items-end">
          {/* //Q1 */}
          <div
            className={`w-full h-1/2 flex flex-col justify-between items-end ${isHidden(
              "Q1"
            )}`}
          >
            <div className="w-full flex font-bold text-justify justify-end items-end px-5">
              <div className="text-wrap border-gray-400 border rounded-2xl bg-gray-300 py-2 px-2">
                Lorem Dolor Sit Amet wadiawdi janwdanwdnawdj
              </div>
            </div>
            <div className="w-full h-full flex flex-row justify-between items-end">
              <div className="w-full h-full flex font-bold justify-end px-5">
                Q1
              </div>
              <div className="flex w-7 h-full justify-center items-start">
                <div className="w-7 h-4 bg-gray-500"></div>
              </div>
              <div className="w-1 flex h-full bg-gray-500"></div>
              <div className="flex w-7 h-full justify-center items-end">
                <div className="w-7 h-4 bg-gray-500"></div>
              </div>
            </div>
          </div>
        </div>

        {/* //Q3 */}
        <div className="h-full flex items-end">
          <div
            className={`w-full h-full flex flex-col justify-between  items-end ${isHidden(
              "Q3"
            )}`}
          >
            <div className="w-full h-full flex flex-row justify-between items-start">
              <div className="w-full flex h-full font-bold justify-end items-end px-5">
                Q3
              </div>
              <div className="flex w-7 h-full justify-center items-end">
                <div className="w-7 h-4 bg-gray-500"></div>
              </div>
              <div className="w-1 flex h-full bg-gray-500"></div>
              <div className="flex w-7 h-full justify-center items-start">
                <div className="w-7 h-4 bg-gray-500"></div>
              </div>
            </div>
            <div className="w-full flex h-full font-bold text-justify justify-end items-start px-5">
              <div className="text-wrap border-gray-400 border rounded-2xl bg-gray-300 py-2 px-2">
                Lorem Dolor Sit Amet wadiawdi janwdanwdnawdj
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative w-[20rem] h-[20rem] bg-gray-300 rounded-full flex justify-center items-center">
        <div className="absolute inset-0 w-full h-full flex justify-center items-center">
          <img
            src={logo}
            alt="Logo"
            className="absolute w-1/2 h-1/2 object-cover rounded-full"
          />
        </div>

        {/* Q1 */}
        <button
          onClick={() => setActive("Q1")}
          className={`absolute font-bold top-[0px] left-[0px] flex justify-center items-center w-[150px] h-[150px] bg-gray-400 rounded-tl-full rounded-br-full transition-all
            hover:top-[-10px] hover:left-[-10px] ${
              active === "Q1" ? "ring-4 ring-black/40" : ""
            }`}
          aria-pressed={active === "Q1"}
        >
          Q1
        </button>

        {/* Q2 */}
        <button
          onClick={() => setActive("Q2")}
          className={`absolute font-bold top-[0px] right-[0px] flex justify-center items-center w-[150px] h-[150px] bg-gray-400 rounded-tr-full rounded-bl-full transition-all
            hover:top-[-10px] hover:right-[-10px] ${
              active === "Q2" ? "ring-4 ring-black/40" : ""
            }`}
          aria-pressed={active === "Q2"}
        >
          Q2
        </button>

        {/* Q3 */}
        <button
          onClick={() => setActive("Q3")}
          className={`absolute font-bold bottom-[0px] left-[0px] flex justify-center items-center w-[150px] h-[150px] bg-gray-400 rounded-bl-full rounded-tr-full transition-all
            hover:bottom-[-10px] hover:left-[-10px] ${
              active === "Q3" ? "ring-4 ring-black/40" : ""
            }`}
          aria-pressed={active === "Q3"}
        >
          Q3
        </button>

        {/* Q4 */}
        <button
          onClick={() => setActive("Q4")}
          className={`absolute font-bold bottom-[0px] right-[0px] flex justify-center items-center w-[150px] h-[150px] bg-gray-400 rounded-br-full rounded-tl-full transition-all
            hover:bottom-[-10px] hover:right-[-10px] ${
              active === "Q4" ? "ring-4 ring-black/40" : ""
            }`}
          aria-pressed={active === "Q4"}
        >
          Q4
        </button>
      </div>

      <div className="flex w-1/4 h-full flex-col justify-between">
        {/* //Q2 */}
        <div
          className={`w-full h-full flex flex-col justify-between items-end ${isHidden(
            "Q2"
          )}`}
        >
          <div className="w-full flex h-full pt-20 font-bold text-justify justify-start items-end px-5">
            <div className="text-wrap border-gray-400 border rounded-2xl bg-gray-300 py-2 px-2">
              Lorem Dolor Sit Amet wadiawdi janwdanwdnawdj
            </div>
          </div>
          <div className="w-full h-full flex flex-row justify-between items-end">
            <div className="flex w-7 h-4 justify-center items-end">
              <div className="w-7 h-4 bg-gray-500"></div>
            </div>
            <div className="w-1 flex h-full bg-gray-500"></div>
            <div className="flex w-7 h-full justify-center items-start">
              <div className="w-7 h-4 bg-gray-500"></div>
            </div>
            <div className="w-full h-full flex font-bold justify-start px-5">
              Q2
            </div>
          </div>
        </div>

        {/* //Q4 */}
        <div className="h-full flex items-end">
          <div
            className={`w-full h-1/2 flex flex-col justify-between items-end ${isHidden(
              "Q4"
            )}`}
          >
            <div className="w-full h-full flex flex-row justify-between items-start">
              <div className="flex w-7 h-4 justify-center items-start">
                <div className="w-7 h-4 bg-gray-500"></div>
              </div>
              <div className="w-1 flex h-full bg-gray-500"></div>
              <div className="flex w-7 h-full justify-center items-end">
                <div className="w-7 h-4 bg-gray-500"></div>
              </div>
              <div className="w-full flex h-full font-bold justify-start items-end px-5">
                Q4
              </div>
            </div>
            <div className="w-full flex h-full pb-20 font-bold text-justify justify-start items-start px-5">
              <div className="text-wrap border-gray-400 border rounded-2xl bg-gray-300 py-2 px-2">
                Lorem Dolor Sit Amet wadiawdi janwdanwdnawdj
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
