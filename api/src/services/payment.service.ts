import { IPayment } from '../interfaces/payment.interface';
import { PaymentRepository } from '../repositories/payment.repository';
import { PaymentFileDTO } from '../dto/paymentFile.dto';
import { PaymentStatus } from '../enums/paymentStatus.enum';

export class PaymentService {
  private repository: PaymentRepository;

  constructor() {
    this.repository = new PaymentRepository();
  }

  getAggregatedData = async (): Promise<Record<PaymentStatus, number>> => {
    return this.repository.getAggregatedData();
  };

  getTransactionList = async (status?: PaymentStatus): Promise<IPayment[]> => {
    return this.repository.getTransactionList(status);
  };

  createPaymentFile = async (dto: PaymentFileDTO): Promise<number> => {
    return await this.repository.createPaymentFile(dto);
  };
}
