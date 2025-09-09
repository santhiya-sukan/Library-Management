import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import all your components
import Home from './components/Home';
import AdminLogin from './components/AdminLogin';
import StudentLogin from './components/StudentLogin';
import FacultyLogin from './components/FacultyLogin';
import AdminDashboard from './components/AdminDashboard';
import StudentDashboard from './components/StudentDashboard';
import FacultyDashboard from './components/FacultyDashboard'; // Updated
import RegisterUser from './components/RegisterUser';
import RegisterFaculty from './components/RegisterFaculty';
import UserList from './components/UserList';
import FacultyList from './components/FacultyList';
import ManageBooksList from './components/ManageBooks';
import AddBook from './components/AddBook';
import SearchBooks from './components/SearchBooks';
import IssueBook from './components/IssueBook';
import IssuedBooksInfo from './components/IssuedBooksInfo'; 
import ReturnBook from './components/ReturnBook';
import ReturnedBooksDashboard from './components/ReturnedBooksDashboard'; 
import ReturnedBooksStudent from './components/ReturnedBooksStudent'; 
import ReturnedBooksFaculty from './components/ReturnedBooksFaculty'; 
import StudentProfile from './components/StudentProfile'; 
import StudentBookHistory from './components/StudentBookHistory'; 
import FacultyBookHistory from './components/FacultyBookHistory'; // NEW: Import FacultyBookHistory

function App() {
  return (
    <Router>
      <Routes>
        {/* Core application routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login-admin" element={<AdminLogin />} />
        <Route path="/login-student" element={<StudentLogin />} />
        <Route path="/login-faculty" element={<FacultyLogin />} />

        {/* Dashboard routes */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/faculty" element={<FacultyDashboard />} />

        {/* User management routes */}
        <Route path="/register-user" element={<RegisterUser />} />
        <Route path="/registered-users" element={<UserList />} />
        <Route path="/users" element={<UserList />} />

        {/* Faculty management routes */}
        <Route path="/register-faculty" element={<RegisterFaculty />} />
        <Route path="/registered-faculty" element={<FacultyList />} />

        {/* Book management routes */}
        <Route path="/manage-books" element={<ManageBooksList />} />
        <Route path="/books" element={<ManageBooksList />} />
        <Route path="/add-book" element={<AddBook />} />
        
        <Route path="/search-books" element={<SearchBooks />} />
        <Route path="/issue-book" element={<IssueBook />} />
        <Route path="/issued-books" element={<IssuedBooksInfo />} /> 
        <Route path="/return-book" element={<ReturnBook />} />
        
        {/* Returned books specific routes */}
        <Route path="/returned-books" element={<ReturnedBooksDashboard />} />
        <Route path="/returned-books-student" element={<ReturnedBooksStudent />} /> 
        <Route path="/returned-books-faculty" element={<ReturnedBooksFaculty />} />

        {/* Student Specific Pages */}
        <Route path="/student-profile" element={<StudentProfile />} /> 
        <Route path="/student-book-history" element={<StudentBookHistory />} /> 

        {/* NEW: Faculty Specific Page */}
        <Route path="/faculty-book-history" element={<FacultyBookHistory />} />

        {/*
          Optional: Add a catch-all route for any undefined paths (404 Not Found)
          You would need to create a NotFound component for this:
          import NotFound from './components/NotFound';
          <Route path="*" element={<NotFound />} />
        */}
      </Routes>
    </Router>
  );
}

export default App;
