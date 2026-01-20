// // import { BrowserRouter, Routes, Route } from "react-router-dom";
// // import Login from "./pages/Login";
// // import Dashboard from "./pages/Dashboard";
// // import ProtectedRoute from "./routes/ProtectedRoute";
// // import { AuthProvider } from "./context/AuthContext";

// // function App() {
// //   return (
// //     <AuthProvider>
// //       <BrowserRouter>
// //         <Routes>
// //           <Route path="/" element={<Login />} />

// //           <Route
// //             path="/dashboard"
// //             element={
// //               <ProtectedRoute allowedRoles={["ADMIN", "USER"]}>
// //                 <Dashboard />
// //               </ProtectedRoute>
// //             }
// //           />
// //         </Routes>
// //       </BrowserRouter>
// //     </AuthProvider>
// //   );
// // }

// // export default App;



// import {  Routes, Route } from "react-router-dom";
// import { AuthProvider } from "./context/AuthContext";
// import ProtectedRoute from "./routes/ProtectedRoute";

// import Login from "./pages/Login";
// import Dashboard from "./pages/Dashboard";

// function App() {
//   return (
//     <AuthProvider>
    
//         <Routes>
//           <Route path="/" element={<Login />} />

//           <Route
//             path="/dashboard"
//             element={
//               <ProtectedRoute allowedRoles={["ADMIN", "USER"]}>
//                 <Dashboard />
//               </ProtectedRoute>
//             }
//           />
//         </Routes>
      
//     </AuthProvider>
//   );
// }

// export default App;




// import { Routes, Route } from "react-router-dom";
// import Login from "./pages/Login";
// import DashboardRouter from "./pages/DashboardRouter";
// import ProtectedRoute from "./routes/ProtectedRoute";

// function App() {
//   return (
//     <Routes>
//       <Route path="/login" element={<Login />} />

//       <Route
//         path="/dashboard"
//         element={
//           <ProtectedRoute>
//             <DashboardRouter />
//           </ProtectedRoute>
//         }
//       />
//     </Routes>
//   );
// }

// export default App;


import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import DashboardRouter from "./pages/DashboardRouter";
import ProtectedRoute from "./routes/ProtectedRoute";

function App() {
  return (
    <Routes>
      {/* Default route */}
      {/* <Route path="/" element={<Navigate to="/login" />} /> */}

      <Route path="/login" element={<Login />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardRouter />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default App;
