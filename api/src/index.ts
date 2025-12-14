import { App } from './app';
import cors from 'cors';
import { PaymentRoute } from './routes/payment.route';

const app = new App({
  port: 8000,
  middlewares: [cors()],
  controllers: [new PaymentRoute()],
});

app.listen();
