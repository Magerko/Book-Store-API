import { IsNotEmpty, IsString, Length } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CreateUserDto {
    @ApiProperty({ example: 'johndoe', description: 'Unique username', minLength: 3 })
    @IsString()
    @IsNotEmpty()
    @Length(3, 255)
    username: string;

    @ApiProperty({ example: 'john@example.com', description: 'User email address' })
    @IsString()
    @IsNotEmpty()
    @Length(3, 255)
    email: string;

    @ApiProperty({ example: 'password123', description: 'Strong password', minLength: 6 })
    @IsString()
    @IsNotEmpty()
    password: string;
}