// // src/App.js
// import React from "react";
// import Navbar from "./components/Navbar";
// import Hero from "./components/Hero";
// import About from "./components/About";
// import Courses from "./components/Courses";
// import Contact from "./components/Contact";
// import Footer from "./components/Footer";
// import CustomDialog from "./components/CustomDialog";
// import CustomSnackbar from "./components/CustomSnackbar";
// import CustomTable from "./components/CustomTable";
// import CustomList from "./components/CustomList";

// function App() {
//   return (
//     <>
//       <Navbar />
//       <Hero />
//       <About />
//       <Courses />
//       <CustomTable />
//       <CustomList />
//       <CustomDialog />
//       <CustomSnackbar />
//       <Contact />
//       <Footer />
//     </>
//   );
// }

// export default App;
// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Courses from "./components/Courses";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import CustomDialog from "./components/CustomDialog";
import CustomSnackbar from "./components/CustomSnackbar";
import CustomTable from "./components/CustomTable";
import CustomList from "./components/CustomList";
import CustomButtonGroup from "./components/CustomButtonGroup";
import Breadcrumbs from "./components/Breadcrumbs";
import CustomSpeedDial from "./components/CustomSpeedDial";
import Gallery from "./components/Gallery";
import Events from "./components/Events";
import Faculty from "./components/Faculty";

function App() {
  return (
    <Router>
      <Navbar />
      <div style={{ display: 'flex', height:'100%', justifyContent: 'center', marginTop: '10px', marginBottom: '20px' }}>
        <img
          src="/college-image.jpg"
          alt="College campus"
          style={{
            width: '95%',
            maxWidth: '1200px',
            height: 'auto',
            objectFit: 'contain',
            borderRadius: '12px',
            boxShadow: '0 6px 12px rgba(0,0,0,0.15)'
          }}
        />
      </div>
      <Routes>
        <Route path="/" element={
          <>
            <Hero id="home" />
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "About", href: "#about" },
              ]}
            />
            <About id="about" />
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Courses", href: "#courses" },
              ]}
            />
            <Courses id="courses" />
            <CustomButtonGroup />
            <CustomTable />
            <CustomList />
          </>
        } />
        <Route path="/about" element={<About />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/events" element={<Events />} />
        <Route path="/faculty" element={<Faculty />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <CustomDialog />
      <CustomSnackbar />
      <CustomSpeedDial />
      <Footer />
    </Router>
  );
}

export default App;
