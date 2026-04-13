import { createContext, useContext, useReducer, useEffect } from 'react';
import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api'
});

const AuthContext = createContext();

const initialState = {
  user: null,
  loading: true
};

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN_START':
      return { ...state, loading: true };
    case 'LOGIN_SUCCESS':
      localStorage.setItem('token', action.payload.token);
      API.defaults.headers.common['Authorization'] = `Bearer ${action.payload.token}`;
      return { ...state, user: action.payload.user, loading: false };
    case 'LOAD_USER':
      return { ...state, user: action.payload, loading: false };
    case 'LOGOUT':
      localStorage.removeItem('token');
      delete API.defaults.headers.common['Authorization'];
      return { ...initialState, loading: false };
    default:
      return state;
  }
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      API.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      API.get('/auth/me')
        .then(res => dispatch({ type: 'LOAD_USER', payload: res.data }))
        .catch(() => {
          localStorage.removeItem('token');
          dispatch({ type: 'LOAD_USER', payload: null });
        });
    } else {
      dispatch({ type: 'LOAD_USER', payload: null });
    }
  }, []);

  const login = async (email, password) => {
    dispatch({ type: 'LOGIN_START' });
    try {
      const res = await API.post('/auth/login', { email, password });
      dispatch({ type: 'LOGIN_SUCCESS', payload: res.data });
      return res.data;
    } catch (err) {
      dispatch({ type: 'LOAD_USER', payload: null });
      throw err.response?.data?.msg || 'Login failed';
    }
  };

  const register = async (name, email, password) => {
    dispatch({ type: 'LOGIN_START' });
    try {
      const res = await API.post('/auth/register', { name, email, password });
      dispatch({ type: 'LOGIN_SUCCESS', payload: res.data });
      return res.data;
    } catch (err) {
      dispatch({ type: 'LOAD_USER', payload: null });
      throw err.response?.data?.msg || 'Registration failed';
    }
  };

  const logout = () => dispatch({ type: 'LOGOUT' });

  return (
    <AuthContext.Provider value={{ ...state, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

