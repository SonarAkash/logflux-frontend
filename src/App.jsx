
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { Toaster } from 'react-hot-toast';
import theme from './theme/theme.js';
import MainLayout from './layouts/MainLayout.jsx';


const Dashboard = () => <h1>Dashboard Content</h1>;
const Search = () => <h1>Search Content</h1>;
const LiveTail = () => <h1>Live Tail Content</h1>;
const Auth = () => <h1>Login/Signup Page</h1>;

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline /> 
      <Toaster position="top-right" toastOptions={{ style: { background: '#333', color: '#fff' } }} />
      
      <BrowserRouter>
        <Routes>
          
          <Route path="/auth" element={<Auth />} />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          
          <Route element={<MainLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/search" element={<Search />} />
            <Route path="/livetail" element={<LiveTail />} />
            <Route path="/docs" element={<h1>Docs Page</h1>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;