import { IsInt, IsOptional, IsString, Min } from "class-validator";
import { Type } from "class-transformer";
import { ApiPropertyOptional } from "@nestjs/swagger";

export class FilterBookDto {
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

    @ApiPropertyOptional({ example: 'Potter', description: 'Filter by title substring' })
    @IsOptional()
    @IsString()
    title?: string;
}