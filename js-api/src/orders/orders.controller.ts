import {Body, Controller, Post, Req, UseGuards} from '@nestjs/common';
import {OrdersService} from "./orders.service";
import {AuthGuard} from "../auth/auth.guard";
import {CreateOrderDto} from "./dto/create-order.dto";
import type { Request } from "express";
import {Order} from "../generated/prisma/client";
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";

@ApiTags('Orders')
@Controller('orders')
export class OrdersController {
    constructor(private ordersService: OrdersService) {}

    @Post()
    @UseGuards(AuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Create a new order (Purchase books)' })
    @ApiResponse({ status: 201, description: 'The order has been successfully created.' })
    @ApiResponse({ status: 400, description: 'Not enough stock or book not found.' })
    @ApiResponse({ status: 401, description: 'Unauthorized.' })
    async createOrder(@Body() createOrderDto: CreateOrderDto, @Req() req: Request): Promise<Order> {
        const userId = req['user'].sub;
        return await this.ordersService.create(userId, createOrderDto);
    }
}
