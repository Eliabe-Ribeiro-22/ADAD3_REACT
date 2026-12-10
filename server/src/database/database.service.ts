import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { createPool, Pool, PoolConnection, ResultSetHeader, RowDataPacket } from 'mysql2/promise';

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
  private pool!: Pool;

  async onModuleInit(): Promise<void> {
    this.pool = createPool({
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'ADAD3',
      waitForConnections: true,
      connectionLimit: 10,
      dateStrings: true,
    });
    await this.pool.query('SELECT 1');
  }

  async onModuleDestroy(): Promise<void> {
    await this.pool?.end();
  }

  async query<T extends RowDataPacket[]>(sql: string, values: unknown[] = []): Promise<T> {
    const [rows] = await this.pool.execute(sql, values);
    return rows as T;
  }

  async execute(sql: string, values: unknown[] = []): Promise<ResultSetHeader> {
    const [result] = await this.pool.execute(sql, values);
    return result as ResultSetHeader;
  }

  getConnection(): Promise<PoolConnection> {
    return this.pool.getConnection();
  }
}
