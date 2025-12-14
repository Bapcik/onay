import { IParsedData } from "../interfaces/parsed.interface";
import { IPayment } from "../interfaces/payment.interface";
import { parseStatus } from "./parseStatus";

export function parsePaymentFile(content: string): IPayment[] {
  const blocks = content.split('#PAYMENT').filter(block => block.trim());
  const payments: IPayment[] = [];

  for (const block of blocks) {
    const lines = block.trim().split('\n');
    const data: IParsedData = {};

    for (const line of lines) {
      const [key, value] = line.split('=');
      if (key && value) {
        data[key.trim()] = value.trim();
      }
    }


    if (data.TID && data.AMT && data.CUR && data.S && data.TS) {
      payments.push({
        terminalId: data.TID,
        amount: parseInt(data.AMT),
        currency: data.CUR,
        status: parseStatus(data.S) ,
        timestamp: new Date(data.TS)
      });
    }
  }

  return payments;
}