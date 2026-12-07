import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";
import LocalBusinessSchema from "./LocalBusinessSchema.jsx";

export default function SiteLayout() {
  return (
    <div className="app">
      <LocalBusinessSchema />
      <Navbar />
      <main className="main">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
