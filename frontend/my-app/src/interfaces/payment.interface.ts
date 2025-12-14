import { PaymentStatus } from '../enums/paymentStatus.enum';

export interface IPayment {
  id: number;
  terminalId: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  timestamp: string;
}

export interface IPaymentResponse {
  success: boolean;
  data: IPayment[];
}


