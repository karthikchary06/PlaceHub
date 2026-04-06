import { createSlice } from '@reduxjs/toolkit';
import { MOCK_APPLICATIONS } from '../../helpers/mockData';

const initialState = {
  applications: MOCK_APPLICATIONS,
  loading: false,
};

const applicationSlice = createSlice({
  name: 'applications',
  initialState,
  reducers: {
    addApplication: (state, action) => { state.applications.unshift(action.payload); },
    updateStatus: (state, action) => {
      const app = state.applications.find(a => a.id === action.payload.id);
      if (app) app.status = action.payload.status;
    },
    bulkUpdateStatus: (state, action) => {
      action.payload.ids.forEach(id => {
        const app = state.applications.find(a => a.id === id);
        if (app) app.status = action.payload.status;
      });
    },
    setLoading: (state, action) => { state.loading = action.payload; },
  },
});

export const { addApplication, updateStatus, bulkUpdateStatus, setLoading } = applicationSlice.actions;
export default applicationSlice.reducer;
