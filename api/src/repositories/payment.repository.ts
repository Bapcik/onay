import { appDataSource } from '../config/dataSource';
import { IPayment } from '../interfaces/payment.interface';
import { Repository } from 'typeorm';
import { Payment } from '../entities/payment.entity';
import { PaymentStatus } from '../enums/paymentStatus.enum';
import { PaymentFileDTO } from '../dto/paymentFile.dto';
import { parsePaymentFile } from '../utils/parser';

export class PaymentRepository extends Repository<Payment> {
  constructor() {
    super(Payment, appDataSource.createEntityManager());
  }

  async getAggregatedData(): Promise<Record<PaymentStatus, number>> {
    const payments = await this.find();
    const result: Record<string, number> = {};

    payments.forEach((payment) => {
      result[payment.status] = (result[payment.status] || 0) + payment.amount;
    });

    return result as Record<PaymentStatus, number>;
  }

  async getTransactionList(status?: PaymentStatus): Promise<IPayment[]> {
    const payments = await this.find();
    if (status) {
      return payments.filter((payment) => payment.status === status);
    }
    return payments;
  }

  async createPaymentFile(paymentFile: PaymentFileDTO): Promise<number> {
    const { content } = paymentFile;

    const paymentsData = parsePaymentFile(content);

    for (const payment of paymentsData) {
      await this.save(payment);
    }

    return paymentsData.length;
  }
}
