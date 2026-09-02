// import React, { useState } from "react";
// import { auth, signInWithEmailAndPassword, createUserWithEmailAndPassword } from "../firebase";

// export default function AuthModal({ isOpen, onClose }) {
//   const [isSignUp, setIsSignUp] = useState(false);
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   if (!isOpen) return null;

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setLoading(true);

//     try {
//       if (isSignUp) {
//         await createUserWithEmailAndPassword(auth, email, password);
//       } else {
//         await signInWithEmailAndPassword(auth, email, password);
//       }
//       onClose(); // Close modal on success
//     } catch (err) {
//       setError(err.message.replace("Firebase: ", ""));
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
//       <div className="bg-[#121418] border border-gray-800 w-full max-w-md rounded-xl p-6 text-white relative">
//         <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white">✕</button>

//         <h2 className="text-xl font-bold mb-4">{isSignUp ? "Create Account" : "Welcome Back"}</h2>

//         {error && <p className="text-xs text-red-500 mb-3 bg-red-500/10 p-2 rounded border border-red-500/20">{error}</p>}

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <div>
//             <label className="text-xs text-gray-400 block mb-1">Email</label>
//             <input
//               type="email"
//               required
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               className="w-full bg-[#1a1d24] border border-gray-800 rounded-lg p-2.5 text-xs focus:outline-none focus:border-blue-600"
//               placeholder="you@example.com"
//             />
//           </div>

//           <div>
//             <label className="text-xs text-gray-400 block mb-1">Password</label>
//             <input
//               type="password"
//               required
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               className="w-full bg-[#1a1d24] border border-gray-800 rounded-lg p-2.5 text-xs focus:outline-none focus:border-blue-600"
//               placeholder="••••••••"
//             />
//           </div>

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full bg-blue-600 hover:bg-blue-700 font-semibold py-2.5 rounded-lg text-xs transition"
//           >
//             {loading ? "Processing..." : isSignUp ? "Sign Up" : "Log In"}
//           </button>
//         </form>

//         <div className="mt-4 text-center text-xs text-gray-400">
//           {isSignUp ? "Already have an account?" : "Don't have an account?"}{" "}
//           <button
//             type="button"
//             onClick={() => setIsSignUp(!isSignUp)}
//             className="text-blue-500 hover:underline font-medium"
//           >
//             {isSignUp ? "Log In" : "Sign Up"}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }