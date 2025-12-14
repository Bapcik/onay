import { Router } from 'express';
import { IRoute } from '../interfaces/route.interface';
import { PaymentController } from '../controllers/payment.controller';
import { uploadPaymentFile } from '../middlewares/upload.middleware';

export class PaymentRoute implements IRoute {
  public path = '/';
  public router = Router();
  private controller: PaymentController;

  constructor() {
    this.controller = new PaymentController();
    this.init();
  }

  private init() {
    this.router.get('/stats', this.controller.getAggregatedData);
    this.router.get('/payments', this.controller.getTransactionList);
    this.router.post('/ingest', uploadPaymentFile.single('file'), this.controller.createPaymentFile);
  }
}
