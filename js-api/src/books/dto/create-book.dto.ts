import { IsNotEmpty, IsNumber, IsString, Length, MinLength } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CreateBookDto {
    @ApiProperty({ example: 'Harry Potter and the Philosopher\'s Stone', description: 'Title of the book' })
    @IsString()
    @IsNotEmpty()
    @Length(1, 255)
    title: string;

    @ApiProperty({ example: 'A fantasy novel written by British author J. K. Rowling.', description: 'Short description' })
    @IsString()
    @IsNotEmpty()
    @MinLength(3)
    description: string;

    @ApiProperty({ example: 1200, description: 'Price in smallest currency unit (e.g. cents)' })
    @IsNumber()
    @IsNotEmpty()
    price: number;

    @ApiProperty({ example: 50, description: 'Quantity in stock' })
    @IsNumber()
    @IsNotEmpty()
    stock_quantity: number;

    @ApiProperty({ example: 1, description: 'ID of the existing author' })
    @IsNumber()
    @IsNotEmpty()
    author_id: number;
}