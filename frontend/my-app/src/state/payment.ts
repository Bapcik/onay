import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
import type { IPaymentResponse } from '../interfaces/payment.interface';

interface PaymentsFormState {
  paymentsList: IPaymentResponse | null;
}

const initialState: PaymentsFormState = {
  paymentsList: null,
};

export const fetchPaymentList = createAsyncThunk<IPaymentResponse, string>('fetchPaymentList', async (status: string) => {
  const url = status === 'ALL' ? 'http://localhost:8000/payments' : `http://localhost:8000/payments?status=${status}`;
  const response = await axios.get<IPaymentResponse>(url);
  return response.data;
});

export const paymentsSlice = createSlice({
  name: 'payments',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchPaymentList.fulfilled, (state, action) => {
      state.paymentsList = action.payload;
    });
  },
});
export default paymentsSlice.reducer;
