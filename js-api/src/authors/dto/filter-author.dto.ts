import { IsInt, IsOptional, IsString, Min } from "class-validator";
import { Type } from "class-transformer";
import { ApiPropertyOptional } from "@nestjs/swagger";

export class FilterAuthorDto {
    @ApiPropertyOptional({ example: 0, description: 'Offset for pagination' })
    @IsOptional()
    @IsInt()
    @Min(0)
    @Type(() => Number)
    skip?: number;

    @ApiPropertyOptional({ example: 10, description: 'Limit for pagination' })
    @IsOptional()
    @IsInt()
    @Min(1)
    @Type(() => Number)
    take?: number;

    @ApiPropertyOptional({ example: 'Rowling', description: 'Filter by name substring' })
    @IsOptional()
    @IsString()
    name?: string;
}