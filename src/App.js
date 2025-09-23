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
import Breadcrumbs from "./components/Breadcrumbs";  // ✅ import
import CustomSpeedDial from "./components/CustomSpeedDial";  // ✅ import

function App() {
  return (
    <>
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
      <CustomDialog />
      <CustomSnackbar />
      <Contact />
      <CustomSpeedDial />
      <Footer />
    </>
  );
}

export default App;
