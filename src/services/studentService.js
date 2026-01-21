// src/services/studentService.js
import axios from 'axios';

const API_BASE_URL = 'http://localhost:9234/api/student';

const studentService = {
  // Get all students with optional search
  getAllStudents: async (searchQuery = '') => {
    try {
      const response = await axios.get(API_BASE_URL, {
        params: { search: searchQuery }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching students:', error);
      throw error;
    }
  },

  // Get student by ID
  getStudentById: async (id) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching student:', error);
      throw error;
    }
  },

  // Create new student
  createStudent: async (student) => {
    try {
      const response = await axios.post(API_BASE_URL, student);
      return response.data;
    } catch (error) {
      console.error('Error creating student:', error);
      throw error;
    }
  },

  // Update student
  updateStudent: async (id, student) => {
    try {
      const response = await axios.put(`${API_BASE_URL}/${id}`, student);
      return response.data;
    } catch (error) {
      console.error('Error updating student:', error);
      throw error;
    }
  }
};

export default studentService;