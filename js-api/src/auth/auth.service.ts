import {BadRequestException, Injectable, UnauthorizedException} from '@nestjs/common';
import {CreateUserDto} from "../users/dto/create-user.dto";
import {UsersService} from "../users/users.service";
import * as bcrypt from 'bcrypt';
import {LoginDto} from "./dto/login.dto";
import {JwtService} from "@nestjs/jwt";

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService,
    ) {}

    async register(createUserDto: CreateUserDto) {
        const existingUserByEmail = await this.usersService.findByEmail(createUserDto.email);

        if (existingUserByEmail) {
            throw new BadRequestException(`User with email ${createUserDto.email} already exists.`);
        }

        const existingUserByUsername = await this.usersService.findByUsername(createUserDto.username);

        if (existingUserByUsername) {
            throw new BadRequestException(`User with username ${createUserDto.username} already exists.`);
        }

        const hashedPassword = await bcrypt.hash(createUserDto.password, 12);

        return this.usersService.create(createUserDto, hashedPassword);
    }

    async login(loginDto: LoginDto): Promise<{ access_token: string }> {
        const user = await this.usersService.findByUsername(loginDto.username);

        if (!user) {
            throw new UnauthorizedException('Incorrect username or password.');
        }

        const isPasswordCorrect = await bcrypt.compare(loginDto.password, user.password)

        if (!isPasswordCorrect) {
            throw new UnauthorizedException('Incorrect username or password.');
        }

        const payload = { sub: user.id, role: user.role };
        return {
            access_token: await this.jwtService.signAsync(payload),
        }
    }
}
