import { PaymentService } from '../services/payment.service';
import { PaymentFileDTO } from '../dto/paymentFile.dto';
import { RequestHandler } from 'express';
import { PaymentStatus } from '../enums/paymentStatus.enum';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';

export class PaymentController {
  private service: PaymentService;

  constructor() {
    this.service = new PaymentService();
  }

  getAggregatedData: RequestHandler = async (req, res, next) => {
    try {
      const data = await this.service.getAggregatedData();
      res.status(200).send({
        success: true,
        data,
      });
    } catch (e) {
      next(e);
    }
  };

  getTransactionList: RequestHandler = async (req, res, next) => {
    try {
      const status = req.query.status as PaymentStatus;
      const dataTransactionList = await this.service.getTransactionList(status);
      res.status(200).send({
        success: true,
        data: dataTransactionList,
      });
    } catch (e) {
      next(e);
    }
  };

  createPaymentFile: RequestHandler = async (req, res, next) => {
    try {
      const file = req.file;

      if (!file) {
        return res.status(400).send({
          success: false,
          message: 'Файл не загружен',
        });
      }

      const content = file.buffer.toString('utf-8');

      const dto = plainToInstance(PaymentFileDTO, { content });
      const errs = await validate(dto, { whitelist: true });
      if (errs.length > 0) {
        return res.status(400).send({
          success: false,
          errors: errs,
        });
      }
      const count = await this.service.createPaymentFile(dto);
      return res.status(200).send({
        success: true,
        data: count,
      });
    } catch (err) {
      return next(err);
    }
  };
}
