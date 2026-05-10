import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./component/header/Header";
import Footer from "./component/footer/Footer";
import Hero from "./component/hero/Hero";
import Contant from "./component/skil/Skil";




function Layout() {
  return (
    <div className="Layout">
      <Header />
      <Hero />
      <Outlet />
      
      <Footer />
    </div>
  );
}

export default Layout;