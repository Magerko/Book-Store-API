import {BadRequestException, Injectable, NotFoundException} from '@nestjs/common';
import {PrismaService} from "../prisma.service";
import {Order, Prisma} from "../generated/prisma/client";
import {CreateOrderDto} from "./dto/create-order.dto";

@Injectable()
export class OrdersService {
    constructor(private prisma: PrismaService) {}

    async create(userId: number, createOrderDto: CreateOrderDto): Promise<Order> {
        return this.prisma.$transaction(async (tx) => {
            const updateResult = await tx.book.updateMany({
                where: {
                    id: createOrderDto.book_id,
                    stock_quantity: {
                        gte: createOrderDto.quantity,
                    },
                },
                data: {
                    stock_quantity: {
                        decrement: createOrderDto.quantity,
                    }
                }
            });

            if (updateResult.count === 0) {
                throw new BadRequestException('Not enough stock or book not found.')
            }

            const book = await tx.book.findUnique({
                where: {
                    id: createOrderDto.book_id,
                }
            });

            if (!book) {
                throw new NotFoundException(`Book with id ${createOrderDto.book_id} not found.`);
            }

            return tx.order.create({
                data: {
                    user: {
                        connect: {
                            id: userId
                        }
                    },
                    book: {
                        connect: {
                            id: createOrderDto.book_id
                        }
                    },
                    quantity: createOrderDto.quantity,
                    total_price: book.price * createOrderDto.quantity,
                },
            });
        });
    };
}
