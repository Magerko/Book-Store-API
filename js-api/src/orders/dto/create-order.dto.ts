import { IsNotEmpty, IsNumber } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CreateOrderDto {
    @ApiProperty({ example: 1, description: 'ID of the book to purchase' })
    @IsNumber()
    @IsNotEmpty()
    book_id: number;

    @ApiProperty({ example: 2, description: 'Quantity of books' })
    @IsNumber()
    @IsNotEmpty()
    quantity: number;
}