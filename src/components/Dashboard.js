// src/components/Dashboard.js
import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  Button,
  TextField,
  InputAdornment,
  Snackbar,
  Alert,
  CircularProgress
} from '@mui/material';
import {
  Add as AddIcon,
  Search as SearchIcon,
  Refresh as RefreshIcon
} from '@mui/icons-material';
import StudentGrid from './StudentGrid';
import StudentForm from './StudentForm';
import studentService from '../services/studentService';

const Dashboard = () => {
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [openForm, setOpenForm] = useState(false);
  const [editStudent, setEditStudent] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // Fetch students on component mount
  useEffect(() => {
    fetchStudents();
  }, []);

  // Filter students based on search query
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredStudents(students);
    } else {
      const filtered = students.filter(student =>
        student.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredStudents(filtered);
    }
  }, [searchQuery, students]);

  // Fetch all students
  const fetchStudents = async () => {
    setLoading(true);
    try {
      const data = await studentService.getAllStudents();
      setStudents(data);
      setFilteredStudents(data);
      showSnackbar('Students loaded successfully', 'success');
    } catch (error) {
      showSnackbar('Failed to load students', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Handle form submit (create or update)
  const handleFormSubmit = async (formData) => {
    setLoading(true);
    try {
      if (editStudent) {
        await studentService.updateStudent(editStudent.id, formData);
        showSnackbar('Student updated successfully', 'success');
      } else {
        await studentService.createStudent(formData);
        showSnackbar('Student added successfully', 'success');
      }
      fetchStudents();
      setEditStudent(null);
    } catch (error) {
      showSnackbar(`Failed to ${editStudent ? 'update' : 'add'} student`, 'error');
    } finally {
      setLoading(false);
    }
  };

  // Handle edit button click
  const handleEdit = (student) => {
    setEditStudent(student);
    setOpenForm(true);
  };

  // Handle form close
  const handleFormClose = () => {
    setOpenForm(false);
    setEditStudent(null);
  };

  // Show snackbar notification
  const showSnackbar = (message, severity) => {
    setSnackbar({ open: true, message, severity });
  };

  // Close snackbar
  const handleSnackbarClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  // Calculate statistics
  const stats = {
    total: students.length
  };

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      {/* Header */}
      <Box 
        sx={{ 
          mb: 4, 
          p: 4, 
          background: 'linear-gradient(135deg, #8B1E3F 0%, #FF9A56 100%)',
          borderRadius: 3,
          color: 'white',
          boxShadow: '0 10px 30px rgba(139, 30, 63, 0.3)'
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
          <Box>
            <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold', mb: 1 }}>
              Student Management Dashboard
            </Typography>
            <Typography variant="h6" sx={{ opacity: 0.9 }}>
              Manage student records, grades, and performance
            </Typography>
          </Box>
          <Box 
            sx={{ 
              background: 'rgba(255, 255, 255, 0.2)',
              backdropFilter: 'blur(10px)',
              borderRadius: 2,
              p: 3,
              textAlign: 'center',
              minWidth: 120
            }}
          >
            <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 0.5 }}>
              {stats.total}
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Total Students
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Main Content */}
      <Paper 
        sx={{ 
          p: 4, 
          borderRadius: 3,
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
          background: 'linear-gradient(to bottom, #ffffff 0%, #f8f9ff 100%)'
        }}
      >
        {/* Toolbar */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
          <TextField
            placeholder="Search by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            size="small"
            sx={{ 
              minWidth: 300,
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
                background: 'white',
                '&:hover fieldset': {
                  borderColor: '#667eea',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#667eea',
                }
              }
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: '#667eea' }} />
                </InputAdornment>
              )
            }}
          />

          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              variant="outlined"
              startIcon={<RefreshIcon />}
              onClick={fetchStudents}
              disabled={loading}
              sx={{
                borderColor: '#667eea',
                color: '#667eea',
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 600,
                px: 3,
                '&:hover': {
                  borderColor: '#764ba2',
                  background: 'rgba(102, 126, 234, 0.05)'
                }
              }}
            >
              Refresh
            </Button>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => setOpenForm(true)}
              disabled={loading}
              sx={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 600,
                px: 3,
                boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
                  boxShadow: '0 6px 20px rgba(102, 126, 234, 0.5)'
                }
              }}
            >
              Add Student
            </Button>
          </Box>
        </Box>

        {/* Loading State */}
        {loading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
            <CircularProgress />
          </Box>
        )}

        {/* Student Grid */}
        {!loading && (
          <StudentGrid students={filteredStudents} onEdit={handleEdit} />
        )}

        {/* No Data Message */}
        {!loading && filteredStudents.length === 0 && (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h6" color="text.secondary">
              {searchQuery ? 'No students found matching your search' : 'No students available'}
            </Typography>
          </Box>
        )}
      </Paper>

      {/* Student Form Dialog */}
      <StudentForm
        open={openForm}
        onClose={handleFormClose}
        onSubmit={handleFormSubmit}
        editStudent={editStudent}
      />

      {/* Snackbar Notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert onClose={handleSnackbarClose} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default Dashboard;