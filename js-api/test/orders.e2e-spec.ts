import {TestHelper} from "./test-helper";
import request from "supertest";

describe('Orders Module (e2e)', () => {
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

    it('POST /orders - should create order and decrease stock', async () => {
        const user = await helper.createUser('buyer', 'USER');
        const token = helper.generateToken(user.id, user.role);
        const author = await helper.createAuthor();
        const book = await helper.createBook(author.id);

        const response = await request(helper.app.getHttpServer())
            .post('/orders')
            .set('Authorization', `Bearer ${token}`)
            .send({
                book_id: book.id,
                quantity: 2,
            });

        expect(response.status).toBe(201);
        expect(response.body.quantity).toBe(2);
        expect(response.body.total_price).toBe(book.price * 2);

        const updatedBook = await helper.prisma.book.findUnique({
            where: {
                id: book.id
            }
        });

        expect(updatedBook?.stock_quantity).toBe(8); // 10 - 2 = 8
    });

    it('POST /orders - should fail if not enough stock', async () => {
        const user = await helper.createUser('buyer', 'USER');
        const token = helper.generateToken(user.id, user.role);
        const author = await helper.createAuthor();
        const book = await helper.createBook(author.id);

        const response = await request(helper.app.getHttpServer())
            .post('/orders')
            .set('Authorization', `Bearer ${token}`)
            .send({
                book_id: book.id,
                quantity: 100
            });

        expect(response.status).toBe(400);
        expect(response.body.message).toContain('Not enough stock'); // 10 - 100 < 0
    });

    it('POST /orders - should fail if book not found', async () => {
        const user = await helper.createUser('buyer', 'USER');
        const token = helper.generateToken(user.id, user.role);

        const response = await request(helper.app.getHttpServer())
            .post('/orders')
            .set('Authorization', `Bearer ${token}`)
            .send({
                book_id: 99999,
                quantity: 1
            });

        expect(response.status).toBe(400);
    });

    it('POST /orders - should fail if unauthorized', async () => {
        const response = await request(helper.app.getHttpServer())
            .post('/orders')
            .send({
                book_id: 1,
                quantity: 1
            });

        expect(response.status).toBe(401);
    })
})