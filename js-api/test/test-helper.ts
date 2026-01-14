import {ClassSerializerInterceptor, INestApplication, ValidationPipe} from "@nestjs/common";
import {PrismaService} from "../src/prisma.service";
import {JwtService} from "@nestjs/jwt";
import {Test, TestingModule} from "@nestjs/testing";
import {AppModule} from "../src/app.module";
import {UserRole} from "../src/generated/prisma/enums";
import {Reflector} from "@nestjs/core";
import * as bcrypt from "bcrypt";

export class TestHelper {
    public app: INestApplication;
    public prisma: PrismaService;
    public jwtService: JwtService;

    async initialize() {
        const moduleFixture: TestingModule = await Test.createTestingModule({
            imports: [AppModule],
        }).compile();

        this.app = moduleFixture.createNestApplication();

        this.app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
        this.app.useGlobalInterceptors(new ClassSerializerInterceptor(this.app.get(Reflector)));

        this.prisma = moduleFixture.get<PrismaService>(PrismaService);
        this.jwtService = moduleFixture.get<JwtService>(JwtService);

        await this.app.init();
    }

    async close() {
        await this.prisma.$disconnect();
        await this.app.close();
    }

    async cleanDatabase() {
        await this.prisma.$transaction([
            this.prisma.order.deleteMany(),
            this.prisma.book.deleteMany(),
            this.prisma.author.deleteMany(),
            this.prisma.user.deleteMany(),
        ]);
    }

    async createUser(username = 'testuser', role: UserRole = 'USER', password = 'password123') {
        const hashedPassword = await bcrypt.hash(password, 12);

        return this.prisma.user.create({
            data: {
                username,
                email: `${username}@example.com`,
                password: hashedPassword,
                role
            }
        });
    }

    generateToken(userId: number, role: UserRole) {
        return this.jwtService.sign({ sub: userId, role });
    }

    async createAuthor() {
        return this.prisma.author.create({
            data: {
                name: 'Test Author',
                bio: 'Test Bio',
                birth_date: new Date('2000-01-01T00:00:00.000Z'),
            }
        });
    }

    async createBook(authorId: number) {
        return this.prisma.book.create({
            data: {
                title: 'Test Book',
                description: 'Test Description',
                price: 1000,
                stock_quantity: 10,
                author_id: authorId
            }
        })
    }
}