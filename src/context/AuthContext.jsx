


// // import { createContext, useState } from "react";

// // export const AuthContext = createContext();

// // export const AuthProvider = ({ children }) => {
// //   const [auth, setAuth] = useState({
// //     token: localStorage.getItem("token"),
// //     role: localStorage.getItem("role"),
// //   });

// //   const login = (data) => {
// //     localStorage.setItem("token", data.token);
// //     localStorage.setItem("role", data.role);
// //     setAuth(data);
// //   };

// //   const logout = () => {
// //     localStorage.clear();
// //     setAuth(null);
// //   };

// //   return (
// //     <AuthContext.Provider value={{ auth, login, logout }}>
// //       {children}
// //     </AuthContext.Provider>
// //   );
// // };

// import { createContext, useState } from "react";

// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [auth, setAuth] = useState(
//     localStorage.getItem("token")
//       ? {
//           token: localStorage.getItem("token"),
//           role: localStorage.getItem("role"),
//           email: localStorage.getItem("email"),
//         }
//       : null
//   );

//   const login = (data) => {
//     localStorage.setItem("token", data.token);
//     localStorage.setItem("role", data.role);
//     localStorage.setItem("email", data.email);

//     setAuth({
//       token: data.token,
//       role: data.role,
//       email: data.email,
//     });
//   };

//   const logout = () => {
//     localStorage.clear();
//     setAuth(null);
//   };

//   return (
//     <AuthContext.Provider value={{ auth, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };


// import { createContext, useState } from "react";

// export const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [auth, setAuth] = useState(() => ({
//     token: localStorage.getItem("token"),
//     role: localStorage.getItem("role"),
//     userId: localStorage.getItem("userId")
//   }));

//   const login = (data) => {
//     localStorage.setItem("token", data.token);
//     localStorage.setItem("role", data.role);   // ADMIN / ROLE_ADMIN
//     localStorage.setItem("userId", data.id);   // important
//     setAuth({ token: data.token, role: data.role, userId: data.id });
//   };

//   const logout = () => {
//     localStorage.clear();
//     setAuth(null);
//   };

//   return (
//     <AuthContext.Provider value={{ auth, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };


// import { createContext, useState } from "react";

// export const AuthContext = createContext(null);

// export const AuthProvider = ({ children }) => {
//   const [auth, setAuth] = useState({
//     token: localStorage.getItem("token"),
//     role: localStorage.getItem("role"),
//     userId: localStorage.getItem("userId"),
//   });

//   const login = (data) => {
//     localStorage.setItem("token", data.token);
//     localStorage.setItem("role", data.role);
//     localStorage.setItem("userId", data.id);

//     setAuth({
//       token: data.token,
//       role: data.role,
//       userId: data.id,
//     });
//   };

//   const logout = () => {
//     localStorage.clear();
//     setAuth(null);
//   };

//   return (
//     <AuthContext.Provider value={{ auth, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };


import { createContext, useState } from "react";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState({
    token: localStorage.getItem("token"),
    role: localStorage.getItem("role"),
    userId: localStorage.getItem("userId"),
  });

  const login = (data) => {
    localStorage.setItem("token", data.token);
    localStorage.setItem("role", data.role);
    localStorage.setItem("userId", data.id);

    setAuth({
      token: data.token,
      role: data.role,
      userId: data.id,
    });
  };

  const logout = () => {
    localStorage.clear();
    setAuth(null);
  };

  return (
    <AuthContext.Provider value={{ auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
