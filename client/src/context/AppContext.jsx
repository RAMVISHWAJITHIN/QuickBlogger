import { createContext, useContext, useEffect, useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import toast from "react-hot-toast"
// A context lets you share data (state, functions, etc.)
//  across components without props drilling.

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL
const AppContext = createContext();// creates a context object.

export const AppProvider = ({ children }) => {
    const navigate = useNavigate()
    const [token, setToken] = useState(null)
    const [blogs, setBlogs] = useState([])
    const [input, setInput] = useState('')


    const fetchBlogs = async () => {
        try {
            const { data } = await axios.get('/api/blog/all');
            data.success ? setBlogs(data.blogs) : toast.error(data.message)

        } catch (error) {
            toast.error(error.message)
        }
    }
    useEffect(() => {
        fetchBlogs();
        const token = localStorage.getItem('token')
        if (token) {
            setToken(token);
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
            // Meaning you don’t need to manually attach the token each time you call an API with Axios.
            // After this line, every axios.get("/blogs") 
            // will automatically send the token in the request headers:
        }

    }, [])
    const value = {
        axios, navigate, token, setToken, blogs, setBlogs, input, setInput
    }
    return (
        //AppProvider is a wrapper component.
        // AppContext.Provider makes a value available to all components inside it.
        // children → the components wrapped by AppProvider in your app.
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    )
}
// Instead of writing useContext(AppContext) 
// everywhere, you created a custom hook (useAppContext) to simplify access.
export const useAppContext = () => {
    return useContext(AppContext)
}


// import { createContext, useContext, useEffect, useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import toast from "react-hot-toast";

// axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

// const AppContext = createContext();

// export const AppProvider = ({ children }) => {
//   const navigate = useNavigate();

//   const [token, setToken] = useState(null);
//   const [role, setRole] = useState(null); // 'admin' or 'user'
//   const [blogs, setBlogs] = useState([]);
//   const [input, setInput] = useState('');

//   // Fetch all blogs
//   const fetchBlogs = async () => {
//     try {
//       const { data } = await axios.get('/api/blog/all');
//       data.success ? setBlogs(data.blogs) : toast.error(data.message);
//     } catch (error) {
//       toast.error(error.message);
//     }
//   };

//   // Set token and role in context + axios headers
//   const saveAuth = (token, role) => {
//     setToken(token);
//     setRole(role);
//     localStorage.setItem('token', token);
//     localStorage.setItem('role', role);
//     axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
//   };

//   // On mount: load token & role from localStorage
//   useEffect(() => {
//     fetchBlogs();

//     const storedToken = localStorage.getItem('token');
//     const storedRole = localStorage.getItem('role');

//     if (storedToken && storedRole) {
//       setToken(storedToken);
//       setRole(storedRole);
//       axios.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;
//     }
//   }, []);

//   const logout = () => {
//     setToken(null);
//     setRole(null);
//     localStorage.removeItem('token');
//     localStorage.removeItem('role');
//     delete axios.defaults.headers.common['Authorization'];
//     navigate('/login'); // redirect to login
//   };

//   const value = {
//     axios,
//     navigate,
//     token,
//     setToken,
//     role,
//     setRole,
//     saveAuth,
//     logout,
//     blogs,
//     setBlogs,
//     input,
//     setInput,
//   };

//   return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
// };

// export const useAppContext = () => useContext(AppContext);
