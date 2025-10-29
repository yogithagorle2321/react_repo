import React from "react";
import "./App.css";

function App() {
  return (
    <>
  
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1> Media Gallery</h1>

      {/* Image Tag */}
      <section style={{ marginBottom: "30px" }}>
        <h2>1. Image </h2>
        <img
          src="https://m.media-amazon.com/images/I/71qCFFuWrRL._AC_UF894,1000_QL80_.jpg
        " 
          alt="Sample"
          width="300"
          height="200"
          style={{ borderRadius: "10px", boxShadow: "0 0 10px gray" }}
        />
      </section>

      {/* Audio Tag */}
      <section style={{ marginBottom: "30px" }}>
        <h2>2. Audio </h2>
        <audio controls>
          <source src="https://www.w3schools.com/html/horse.mp3" type="audio/mp3" />
        Your browser does not support the audio element.
        </audio>
      </section>

      {/* Video Tag */}
      <section style={{ marginBottom: "30px" }}>
        <h2>3. Video </h2>
       <video width="400" height="250" controls>
  <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />

  Your browser does not support the video tag.
</video>
      </section>
</div>

    </>
  );
}

export default App;