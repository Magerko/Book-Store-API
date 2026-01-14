import {Injectable, NotFoundException} from '@nestjs/common';
import {PrismaService} from "../prisma.service";
import { Book, Prisma } from "../generated/prisma/client";
import {CreateBookDto} from "./dto/create-book.dto";
import {FilterBookDto} from "./dto/filter-book.dto";
import {UpdateBookDto} from "./dto/update-book.dto";

@Injectable()
export class BooksService {
    constructor(private prisma: PrismaService) {}

    async create(createBookDto: CreateBookDto): Promise<Book> {
        const { author_id, ...bookData } = createBookDto;

        return this.prisma.book.create({
            data: {
                ...bookData,

                author: {
                    connect: {
                        id: author_id,
                    }
                }
            }
        });
    };

    async findOne(id: number): Promise<Book> {
        const book = await this.prisma.book.findUnique({
                where: {
                    id: id
                }
            });

        if (!book) {
            throw new NotFoundException(`Book with id ${id} not found.`);
        }

        return book;
    }

    async findAll(filterBookDto: FilterBookDto): Promise<Book[]> {
        const where = this.whereClause(filterBookDto);

        return this.prisma.book.findMany({
            skip: filterBookDto.skip,
            take: filterBookDto.take,
            where,
            include: { author: true }
        })
    };

    private whereClause(filterBookDto: FilterBookDto): Prisma.BookWhereInput {
        const where: Prisma.BookWhereInput = {};

        if (filterBookDto.title) {
            where.title = {
                contains: filterBookDto.title,
                mode: 'insensitive'
            }
        }

        return where;
    }

    async update(id: number, updateBookDto: UpdateBookDto): Promise<Book> {
        const { author_id, ...bookData } = updateBookDto;

        return this.prisma.book.update({
            where: { id },
            data: {
                ...bookData,
                author: author_id ? {
                    connect: {
                        id: author_id,
                    }
                } : undefined
            }
        })
    }

    async remove(id: number): Promise<Book> {
        return this.prisma.book.delete({
            where: { id }
        });
    }
}
