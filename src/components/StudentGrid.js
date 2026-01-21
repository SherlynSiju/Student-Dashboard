// src/components/StudentGrid.js
import React, { useMemo } from 'react';
import { AgGridReact } from 'ag-grid-react';
import { Button, Box, Chip } from '@mui/material';
import { Edit as EditIcon } from '@mui/icons-material';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-material.css';

const StudentGrid = ({ students, onEdit }) => {
  // Action cell renderer
  const ActionCellRenderer = (props) => {
    return (
      <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', height: '100%' }}>
        <Button
          variant="outlined"
          size="small"
          startIcon={<EditIcon />}
          onClick={() => onEdit(props.data)}
          sx={{
            borderColor: '#8B1E3F',
            color: '#8B1E3F',
            '&:hover': {
              borderColor: '#FF9A56',
              background: 'rgba(139, 30, 63, 0.05)'
            }
          }}
        >
          Edit
        </Button>
      </Box>
    );
  };

  // Grade cell renderer
  const GradeCellRenderer = (props) => {
    const mark = props.value;
    let color = 'default';
    let label = 'N/A';

    if (mark >= 90) {
      color = 'success';
      label = 'A+';
    } else if (mark >= 80) {
      color = 'success';
      label = 'A';
    } else if (mark >= 70) {
      color = 'info';
      label = 'B';
    } else if (mark >= 60) {
      color = 'warning';
      label = 'C';
    } else if (mark >= 50) {
      color = 'warning';
      label = 'D';
    } else {
      color = 'error';
      label = 'F';
    }

    return <Chip label={label} color={color} size="small" />;
  };

  // Column definitions
  const columnDefs = useMemo(() => [
    {
      headerName: 'ID',
      field: 'id',
      width: 80,
      filter: 'agNumberColumnFilter',
      sortable: true
    },
    {
      headerName: 'Name',
      field: 'name',
      flex: 1,
      filter: 'agTextColumnFilter',
      sortable: true
    },
    {
      headerName: 'Age',
      field: 'age',
      width: 100,
      filter: 'agNumberColumnFilter',
      sortable: true
    },
    {
      headerName: 'Mark',
      field: 'mark',
      width: 120,
      filter: 'agNumberColumnFilter',
      sortable: true,
      valueFormatter: (params) => params.value ? params.value.toFixed(2) : '0.00'
    },
    {
      headerName: 'Grade',
      field: 'mark',
      width: 120,
      cellRenderer: GradeCellRenderer,
      sortable: true
    },
    {
      headerName: 'Actions',
      field: 'actions',
      width: 150,
      cellRenderer: ActionCellRenderer,
      sortable: false,
      filter: false,
      pinned: 'right'
    }
  ], []);

  // Default column definition
  const defaultColDef = useMemo(() => ({
    resizable: true,
    sortable: true,
    filter: true
  }), []);

  return (
    <div className="ag-theme-material" style={{ height: '600px', width: '100%' }}>
      <AgGridReact
        rowData={students}
        columnDefs={columnDefs}
        defaultColDef={defaultColDef}
        pagination={true}
        paginationPageSize={10}
        paginationPageSizeSelector={[10, 20, 50, 100]}
        animateRows={true}
        rowSelection="single"
        suppressCellFocus={true}
      />
    </div>
  );
};

export default StudentGrid;