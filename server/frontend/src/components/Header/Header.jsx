import React from "react";

const Header = () => {
  const username = sessionStorage.getItem("username");

  const logout = async (e) => {
    e.preventDefault();
    await fetch(window.location.origin + "/djangoapp/logout");
    sessionStorage.removeItem("username");
    window.location.href = window.location.origin;
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light" style={{ backgroundColor: "darkturquoise", height: "1in", display: "flex", alignItems: "center", padding: "0 20px" }}>
      <h2 style={{ marginRight: "40px" }}>Dealerships</h2>
      <a className="nav-link" style={{ fontSize: "larger", marginRight: "20px" }} href="/">Home</a>
      <a className="nav-link" style={{ fontSize: "larger", marginRight: "20px" }} href="/about">About Us</a>
      <a className="nav-link" style={{ fontSize: "larger", marginRight: "20px" }} href="/contact">Contact Us</a>
      <div style={{ marginLeft: "auto", display: "flex", alignItems: "center" }}>
        {username ? (
          <>
            <span style={{ marginRight: "15px", fontWeight: "bold" }}>{username}</span>
            <a className="nav-link" href="/" onClick={logout}>Logout</a>
          </>
        ) : (
          <>
            <a className="nav-link" style={{ marginRight: "15px" }} href="/login">Login</a>
            <a className="nav-link" href="/register">Register</a>
          </>
        )}
      </div>
    </nav>
  );
};

export default Header;
