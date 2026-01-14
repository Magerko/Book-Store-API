import {TestHelper} from "./test-helper";
import request from "supertest";

describe('Auth Module (e2e)', () => {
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

    it('should register a new user', async () => {
        const response = await request(helper.app.getHttpServer())
            .post('/auth/register')
            .send({
                username: 'newuser',
                email: 'newuser@example.com',
                password: 'password123'
            });

        expect(response.status).toBe(201);
        expect(response.body.username).toBe('newuser');
        expect(response.body.email).toBe('newuser@example.com');
        expect(response.body.password).toBeUndefined();
        expect(response.body.role).toBe('USER');
    });

    it('should not register duplicate username', async () => {
        await helper.createUser('existing', 'USER');

        const response = await request(helper.app.getHttpServer())
            .post('/auth/register')
            .send({
                username: 'existing',
                email: 'other@example.com',
                password: 'password123',
            })

        expect(response.status).toBe(400);
        expect(response.body.message).toContain('already exists');
    });

    it('should login successfully', async () => {
        await request(helper.app.getHttpServer())
            .post('/auth/register')
            .send({
                username: 'realuser',
                email: 'realuser@example.com',
                password: 'realpassword123',
            })
            .expect(201);

        const response = await request(helper.app.getHttpServer())
            .post('/auth/login')
            .send({
                username: 'realuser',
                password: 'realpassword123',
            });

        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('access_token');
    });

    it('should fail login with wrong password', async () => {
        await request(helper.app.getHttpServer())
            .post('/auth/register')
            .send({
                username: 'realuser',
                email: 'real@test.com',
                password: 'realpassword123',
            });

        const response = await request(helper.app.getHttpServer())
            .post('/auth/login')
            .send({
                username: 'realuser',
                password: 'wrongpassword123',
            });

        expect(response.status).toBe(401);
    })
})