import React from "react";
import Header, { Footer } from "./HeaderFooter";  

function App() {
  return (
    <div>
      <Header />
      <main>
        <h2>Home Page</h2>
        <p>This is the main content of the app.</p>
      </main>
      <Footer />
    </div>
  );
}

export default App;
