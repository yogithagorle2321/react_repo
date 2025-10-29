import React from "react";

//  Default export 
function Header() {
  return (
    <header>
      <h1>Welcome to My page</h1>
      <p>This is the Header section </p>
    </header>
  );
}

//  Named export
export function Footer() {
  return (
    <footer>
      <p>I am footer </p>
    </footer>
  );
}


export default Header;
