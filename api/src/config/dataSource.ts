import { Payment } from '../entities/payment.entity';
import { DataSource, DataSourceOptions } from 'typeorm';
import { SeederOptions } from 'typeorm-extension';

const options: DataSourceOptions & SeederOptions = {
  type: 'mysql',
  host: 'localhost',
  port: 3306,
  username: 'root',
  password: '***', //пароль к бд
  database: 'payments_db',
  synchronize: true,
  logging: false,
  entities: [Payment],
};

export const appDataSource = new DataSource(options);
