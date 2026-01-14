import {Body, Controller, HttpCode, HttpStatus, Post} from '@nestjs/common';
import {AuthService} from "./auth.service";
import {CreateUserDto} from "../users/dto/create-user.dto";
import {LoginDto} from "./dto/login.dto";
import {UserEntity} from "../users/entity/user.entity";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) {}

    @Post('register')
    @ApiOperation({ summary: 'Register a new user' })
    @ApiResponse({ status: 201, description: 'The user has been successfully created.', type: UserEntity })
    @ApiResponse({ status: 400, description: 'User with this email or username already exists.' })
    @Post('register')
    async register(@Body() createUserDto: CreateUserDto): Promise<UserEntity> {
        const user = await this.authService.register(createUserDto);

        return new UserEntity(user);
    }

    @Post('login')
    @HttpCode(HttpStatus.OK)
    @ApiOperation({ summary: 'Log in and get JWT token' })
    @ApiResponse({ status: 200, description: 'Return access_token.', schema: { example: { access_token: "eyJhbG..." } } })
    @ApiResponse({ status: 401, description: 'Invalid credentials.' })
    async login(@Body() loginDto: LoginDto): Promise<{ access_token: string }> {
        return await this.authService.login(loginDto);
    }
}
