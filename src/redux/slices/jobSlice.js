import { createSlice } from '@reduxjs/toolkit';
import { MOCK_JOBS } from '../../helpers/mockData';

const initialState = {
  jobs: MOCK_JOBS,
  loading: false,
  selectedJob: null,
  filters: { branch: '', minCGPA: '', search: '' },
};

const jobSlice = createSlice({
  name: 'jobs',
  initialState,
  reducers: {
    setJobs: (state, action) => { state.jobs = action.payload; },
    addJob: (state, action) => { state.jobs.unshift(action.payload); },
    removeJob: (state, action) => { state.jobs = state.jobs.filter(j => j.id !== action.payload); },
    setSelectedJob: (state, action) => { state.selectedJob = action.payload; },
    setFilters: (state, action) => { state.filters = { ...state.filters, ...action.payload }; },
    setLoading: (state, action) => { state.loading = action.payload; },
  },
});

export const { setJobs, addJob, removeJob, setSelectedJob, setFilters, setLoading } = jobSlice.actions;
export default jobSlice.reducer;
