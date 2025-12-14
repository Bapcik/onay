import { PaymentStatus } from '../enums/paymentStatus.enum';

export interface IPayment {
  terminalId: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  timestamp: Date;
}
