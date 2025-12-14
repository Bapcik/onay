import { PaymentStatus } from "../enums/paymentStatus.enum";

export function parseStatus(s: string): PaymentStatus {
  if (s.startsWith('ERR:')) return PaymentStatus.ERROR;
  switch (s) {
    case 'NEW':
      return PaymentStatus.NEW;
    case 'SUCCESS':
      return PaymentStatus.SUCCESS;
    default:
      return PaymentStatus.ERROR;
  }
}