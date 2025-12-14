import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import type { IAggregatedPayments } from '../interfaces/aggregatedData.interface';

interface AggregatedDataFormState {
  aggregatedDataList: IAggregatedPayments | null;
}

const initialState: AggregatedDataFormState = {
  aggregatedDataList: null,
};


export const fetchAggregatedDataList = createAsyncThunk<
  IAggregatedPayments,
  void
>("fetchAggregatedDataList", async () => {
  const url = "http://localhost:8000/stats";
  const response = await axios.get<IAggregatedPayments>(url);
  return response.data;
});

export const aggregatedDataSlice = createSlice({
  name: 'aggregatedData',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchAggregatedDataList.fulfilled,(state, action) => {
      state.aggregatedDataList = action.payload;
    });

  },
});
export default aggregatedDataSlice.reducer;
