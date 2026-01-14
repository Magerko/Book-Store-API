import {Body, Controller, Get, Param, ParseIntPipe, Post, Query, UseGuards} from '@nestjs/common';
import {AuthorsService} from "./authors.service";
import {FilterAuthorDto} from "./dto/filter-author.dto";
import {Author} from "../generated/prisma/client";
import {CreateAuthorDto} from "./dto/create-author.dto";
import {Roles} from "../roles/roles.decorator";
import {AuthGuard} from "../auth/auth.guard";
import {RolesGuard} from "../roles/roles.guard";
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";

@ApiTags('Authors')
@Controller('authors')
export class AuthorsController {
    constructor(private authorsService: AuthorsService) {}

    @Get()
    @ApiOperation({ summary: 'Get list of authors' })
    @ApiResponse({ status: 200, description: 'Return list of authors.' })
    async findAll(@Query() filterAuthorDto: FilterAuthorDto): Promise<Author[]> {
        return await this.authorsService.findAll(filterAuthorDto);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get author details' })
    @ApiResponse({ status: 200, description: 'Return author details.' })
    @ApiResponse({ status: 404, description: 'Author not found.' })
    async findOne(@Param('id', ParseIntPipe) id: number, @Query() filterAuthorDto: FilterAuthorDto): Promise<Author> {
        return await this.authorsService.findOne(id, filterAuthorDto);
    }

    @Post()
    @UseGuards(AuthGuard, RolesGuard)
    @Roles('ADMIN')
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Create a new author (Admin only)' })
    @ApiResponse({ status: 201, description: 'The author has been successfully created.' })
    @ApiResponse({ status: 403, description: 'Forbidden. Requires ADMIN role.' })
    async create(@Body() createAuthorDto: CreateAuthorDto) {
        return await this.authorsService.create(createAuthorDto);
    }
}
