import {
    Controller,
    Get,
    Post,
    Body,
    Patch,
    Param,
    Delete,
    Query,
    ParseIntPipe,
    NotFoundException, HttpStatus, HttpCode, UseGuards
} from '@nestjs/common';
import { BooksService } from './books.service';
import {FilterBookDto} from "./dto/filter-book.dto";
import {Book} from "../generated/prisma/client";
import {CreateBookDto} from "./dto/create-book.dto";
import {UpdateBookDto} from "./dto/update-book.dto";
import {Roles} from "../roles/roles.decorator";
import {AuthGuard} from "../auth/auth.guard";
import { RolesGuard } from "../roles/roles.guard";
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";

@ApiTags('Books')
@Controller('books')
export class BooksController {
    constructor(private booksService: BooksService) {}

    @Get()
    @ApiOperation({ summary: 'Get list of books' })
    @ApiResponse({ status: 200, description: 'Return list of books.' })
    async findAll(@Query() filterBookDto: FilterBookDto): Promise<Book[]> {
        return await this.booksService.findAll(filterBookDto);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get book details' })
    @ApiResponse({ status: 200, description: 'Return book details.' })
    @ApiResponse({ status: 404, description: 'Book not found.' })
    async findOne(@Param('id', ParseIntPipe) id: number) {
        return await this.booksService.findOne(id);
    }

    @Post()
    @UseGuards(AuthGuard, RolesGuard)
    @Roles('ADMIN')
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Create a new book (Admin only)' })
    @ApiResponse({ status: 201, description: 'The book has been successfully created.' })
    @ApiResponse({ status: 403, description: 'Forbidden. Requires ADMIN role.' })
    async create(@Body() createBookDto: CreateBookDto) {
        return await this.booksService.create(createBookDto);
    }

    @Patch(':id')
    @UseGuards(AuthGuard, RolesGuard)
    @Roles('ADMIN')
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Update a book (Admin only)' })
    @ApiResponse({ status: 200, description: 'The book has been successfully updated.' })
    @ApiResponse({ status: 404, description: 'Book not found.' })
    @ApiResponse({ status: 403, description: 'Forbidden. Requires ADMIN role.' })
    async update(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateBookDto: UpdateBookDto
    ) {
        const updated = await this.booksService.update(id, updateBookDto);
        if (!updated) {
            throw new NotFoundException(`Book with id ${id} not found`);
        }
    }

    @Delete(':id')
    @UseGuards(AuthGuard, RolesGuard)
    @Roles('ADMIN')
    @ApiBearerAuth()
    @HttpCode(HttpStatus.NO_CONTENT)
    @ApiOperation({ summary: 'Delete a book (Admin only)' })
    @ApiResponse({ status: 204, description: 'The book has been successfully deleted.' })
    @ApiResponse({ status: 404, description: 'Book not found.' })
    @ApiResponse({ status: 403, description: 'Forbidden. Requires ADMIN role.' })
    async remove(@Param('id', ParseIntPipe) id: number) {
        const deleted = await this.booksService.remove(id);
        if (!deleted) {
            throw new NotFoundException(`Book with id ${id} not found.`)
        }
    }
}
