import {Injectable, NotFoundException} from '@nestjs/common';
import {PrismaService} from "../prisma.service";
import {Author, Prisma} from "../generated/prisma/client";
import {FilterBookDto} from "../books/dto/filter-book.dto";
import {FilterAuthorDto} from "./dto/filter-author.dto";
import {CreateAuthorDto} from "./dto/create-author.dto";

@Injectable()
export class AuthorsService {
    constructor(private prisma: PrismaService) {}

    async create(createAuthorDto: CreateAuthorDto): Promise<Author> {
        return this.prisma.author.create({
            data: createAuthorDto
        })
    };

    async findAll(filterAuthorDto: FilterAuthorDto): Promise<Author[]> {
        return this.prisma.author.findMany({
            skip: filterAuthorDto.skip,
            take: filterAuthorDto.take,
        })
    };

    async findOne(id: number, filterAuthorDto: FilterAuthorDto): Promise<Author> {
        const where = this.whereClause(filterAuthorDto);

        const author = await this.prisma.author.findUnique({
            where: {
                id: id,
                name: filterAuthorDto.name,
            }
        })

        if (!author) {
            throw new NotFoundException(`Author with id ${id} not found.`);
        }

        return author;
    };

    private whereClause(filterAuthorDto: FilterAuthorDto): Prisma.AuthorWhereInput {
        const where: Prisma.AuthorWhereInput = {};

        if (filterAuthorDto.name) {
            where.name = {
                contains: filterAuthorDto.name,
                mode: 'insensitive'
            }
        }

        return where;
    }
}
