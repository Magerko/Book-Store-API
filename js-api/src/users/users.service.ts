import {Injectable, NotFoundException} from '@nestjs/common';
import {PrismaService} from "../prisma.service";
import {User} from "../generated/prisma/client";
import {CreateUserDto} from "./dto/create-user.dto";

@Injectable()
export class UsersService {
    constructor(private prisma: PrismaService) {}

    async create(createUserDto: CreateUserDto, hashedPassword: string): Promise<User> {
        return this.prisma.user.create({
            data: {
                ...createUserDto,
                password: hashedPassword,
            }
        })
    }

    async findById(id: number): Promise<User> {
        const user = await this.prisma.user.findUnique({
            where: {
                id: id,
            }
        })

        if (!user) {
            throw new NotFoundException(`User with id ${id} not found.`);
        }

        return user;
    }

    async findByEmail(email: string): Promise<User | null> {
        return this.prisma.user.findUnique({
            where: {
                email: email
            }
        })
    }

    async findByUsername(username: string): Promise<User | null> {
        return this.prisma.user.findUnique({
            where: {
                username: username
            }
        })
    }
}
