import { IsDate, IsNotEmpty, IsOptional, IsString, Length, MaxDate } from "class-validator";
import { Type } from "class-transformer";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class CreateAuthorDto {
    @ApiProperty({ example: 'J.K. Rowling', description: 'Full name of the author' })
    @IsString()
    @IsNotEmpty()
    @Length(3, 255)
    name: string;

    @ApiPropertyOptional({ example: 'British author and philanthropist...', description: 'Biography' })
    @IsString()
    @IsOptional()
    bio: string;

    @ApiPropertyOptional({ example: '1965-07-31T00:00:00.000Z', description: 'Date of birth (ISO 8601)' })
    @IsDate()
    @Type(() => Date)
    @IsOptional()
    @MaxDate(() => new Date())
    birth_date: Date;
}