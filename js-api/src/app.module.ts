import { Module } from '@nestjs/common';
import { BooksModule } from './books/books.module';
import { ConfigModule } from "@nestjs/config";
import { AuthorsModule } from './authors/authors.module';
import { OrdersModule } from './orders/orders.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { AppController } from './app.controller';

@Module({
    imports: [ConfigModule.forRoot({
        isGlobal: true,
        ignoreEnvFile: process.env.NODE_ENV === 'test',
        envFilePath: '.env'
    }), BooksModule, AuthorsModule, OrdersModule, AuthModule, UsersModule],
    controllers: [AppController],
    providers: [],
})
export class AppModule {}
