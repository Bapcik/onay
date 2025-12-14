import { PaymentStatus } from '../enums/paymentStatus.enum';
import { IPayment } from '../interfaces/payment.interface';
import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'payments' })
export class Payment implements IPayment {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  terminalId!: string;

  @Column()
  amount!: number;

  @Column()
  currency!: string;

  @Column({
    type: 'enum',
    enum: PaymentStatus,
  })
  status!: PaymentStatus;

  @Column({ type: 'timestamp' })
  timestamp!: Date;
}
