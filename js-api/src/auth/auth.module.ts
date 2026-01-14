import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import {UsersService} from "../users/users.service";
import {UsersModule} from "../users/users.module";
import {JwtModule} from "@nestjs/jwt";
import {jwtConstants} from "./constants";
import {PrismaService} from "../prisma.service";

@Module({
    imports: [
        UsersModule,
        JwtModule.register({
            global: true,
            secret: jwtConstants.secret,
            signOptions: {
                expiresIn: jwtConstants.expiresIn,
                algorithm: jwtConstants.algorithm
            }
        })
    ],
    providers: [AuthService, UsersService, PrismaService],
    controllers: [AuthController]
})
export class AuthModule {}
