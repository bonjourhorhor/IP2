import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { Receipt } from '../receipts/entities/receipts.entity';

export const databaseConfig: TypeOrmModuleOptions = {
  type: 'postgres',
  host: process.env.DATABASE_HOST || 'localhost',
  port: parseInt(process.env.DATABASE_PORT || '5432', 10),
  username: process.env.DATABASE_USER || 'postgres',
  password: process.env.DATABASE_PASSWORD || '123456',
  database: process.env.DATABASE_NAME || 'receipts_db',
  entities: [Receipt],
  synchronize: true,
  logging: false,
};
