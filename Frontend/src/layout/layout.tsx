import React from "react";
import Navbar from "../components/navbar";

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return(
    <div className="min-h-screen bg-black text-white
    ">
      
      <Navbar />

      <main className="p-4">
        {children}
      </main>
    </div>
  )
}

export default Layout;