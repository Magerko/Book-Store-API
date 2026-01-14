import {TestHelper} from "./test-helper";
import request from "supertest";

describe('Authors Module (e2e)', () => {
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

    it('GET /authors - should return empty list', async () => {
        const response = await request(helper.app.getHttpServer())
            .get('/authors');

        expect(response.status).toBe(200);
        expect(response.body).toEqual([]);
    });

    it('GET /authors - should return list of authors', async () => {
        await helper.createAuthor();

        const response = await request(helper.app.getHttpServer())
            .get('/authors');

        expect(response.status).toBe(200);
        expect(response.body).toHaveLength(1);
        expect(response.body[0].name).toBe('Test Author');
        expect(response.body[0].bio).toBe('Test Bio');
        expect(response.body[0].birth_date).toEqual('2000-01-01T00:00:00.000Z');
    });

    it('POST /authors - should create author as ADMIN', async () => {
        const admin = await helper.createUser('admin', 'ADMIN');
        const token = helper.generateToken(admin.id, admin.role);

        const response = await request(helper.app.getHttpServer())
            .post('/authors')
            .set('Authorization', `Bearer ${token}`)
            .send({
                name: 'New Author',
                bio: 'New Bio',
                birth_date: '2000-01-01T00:00:00.000Z',
            });

        expect(response.status).toBe(201);
        expect(response.body.name).toBe('New Author');
        expect(response.body.bio).toBe('New Bio');
        expect(response.body.birth_date).toEqual('2000-01-01T00:00:00.000Z');
    });

    it('POST /authors - should fail for USER role', async () => {
        const user = await helper.createUser('user', 'USER');
        const token = helper.generateToken(user.id, user.role);

        const response = await request(helper.app.getHttpServer())
            .post('/authors')
            .set('Authorization', `Bearer ${token}`)
            .send({
                name: 'Should Fail'
            })

        expect(response.status).toBe(403);
    });

    it('POST /authors - should validate future birth date', async () => {
        const admin = await helper.createUser('admin', 'ADMIN');
        const token = helper.generateToken(admin.id, admin.role);

        const response = await request(helper.app.getHttpServer())
            .post('/authors')
            .set('Authorization', `Bearer ${token}`)
            .send({
                name: 'Future Author',
                birth_date: '2099-01-01T00:00:00.000Z',
            })

        expect(response.status).toBe(400);
    });

    it('GET /authors/:id - should return author details', async () => {
        const author = await helper.createAuthor();

        const response = await request(helper.app.getHttpServer())
            .get(`/authors/${author.id}`)

        expect(response.status).toBe(200);
        expect(response.body.id).toBe(author.id);
    })
})