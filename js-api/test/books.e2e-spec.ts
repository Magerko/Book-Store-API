import {TestHelper} from "./test-helper";
import request from "supertest";

describe('Books Module (e2e)', () => {
    let helper: TestHelper;

    beforeAll(async () => {
        helper = new TestHelper();
        await helper.initialize();
    });

    afterAll(async () => {
        await helper.close();
    });

    beforeEach(async () => {
        await helper.cleanDatabase();
    });

    it('GET /books - should return books', async () => {
        const author = await helper.createAuthor();
        await helper.createBook(author.id);

        const response = await request(helper.app.getHttpServer())
            .get('/books');

        expect(response.status).toBe(200);
        expect(response.body).toHaveLength(1);
        expect(response.body[0].title).toBe('Test Book');
        expect(response.body[0].description).toBe('Test Description');
        expect(response.body[0].price).toBe(1000);
        expect(response.body[0].stock_quantity).toBe(10);
        expect(response.body[0].author_id).toBe(author.id);
    });

    it('GET /books - should filter by title', async () => {
        const author = await helper.createAuthor();

        await helper.prisma.book.create({
            data: {
                title: 'Harry Potter',
                description: 'Magic',
                price: 10,
                stock_quantity: 10,
                author_id: author.id
            }
        });

        await helper.prisma.book.create({
            data: {
                title: 'Lord of the Rings',
                description: 'Rings',
                price: 10,
                stock_quantity: 10,
                author_id: author.id
            }
        });

        const response = await request(helper.app.getHttpServer())
            .get('/books?title=Potter');

        expect(response.status).toBe(200);
        expect(response.body).toHaveLength(1);
        expect(response.body[0].title).toBe('Harry Potter');
        expect(response.body[0].description).toBe('Magic');
        expect(response.body[0].price).toBe(10);
        expect(response.body[0].stock_quantity).toBe(10);
        expect(response.body[0].author_id).toBe(author.id);
    });

    it('POST /books - should create book as ADMIN', async () => {
        const admin = await helper.createUser('admin', 'ADMIN');
        const token = helper.generateToken(admin.id, admin.role);
        const author = await helper.createAuthor();

        const response = await request(helper.app.getHttpServer())
            .post('/books')
            .set('Authorization', `Bearer ${token}`)
            .send({
                title: 'New Book',
                description: 'Desc',
                price: 500,
                stock_quantity: 20,
                author_id: author.id
            });

        expect(response.status).toBe(201);
        expect(response.body.title).toBe('New Book');
        expect(response.body.description).toBe('Desc');
        expect(response.body.price).toBe(500);
        expect(response.body.stock_quantity).toBe(20);
        expect(response.body.author_id).toBe(author.id);
    });

    it('PATCH /books/:id - should update price', async () => {
        const admin = await helper.createUser('admin', 'ADMIN');
        const token = helper.generateToken(admin.id, admin.role);
        const author = await helper.createAuthor();
        const book = await helper.createBook(author.id);

        const response = await request(helper.app.getHttpServer())
            .patch(`/books/${book.id}`)
            .set('Authorization', `Bearer ${token}`)
            .send({
                price: 9999
            });

        expect(response.status).toBe(200);

        const updatedBook = await helper.prisma.book.findUnique({
            where: {
                id: book.id
            }
        });

        expect(updatedBook?.price).toBe(9999);
    });

    it('DELETE /books/:id - should delete the book', async () => {
        const admin = await helper.createUser('admin', 'ADMIN');
        const token = helper.generateToken(admin.id, admin.role);
        const author = await helper.createAuthor();
        const book = await helper.createBook(author.id);

        const response = await request(helper.app.getHttpServer())
            .delete(`/books/${book.id}`)
            .set('Authorization', `Bearer ${token}`)

        expect(response.status).toBe(204);

        const deletedBook = await helper.prisma.book.findUnique({
            where: {
                id: book.id
            }
        });

        expect(deletedBook).toBeNull();
    })
})