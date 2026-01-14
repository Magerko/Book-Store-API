import {Controller, Get} from "@nestjs/common";

@Controller()
export class AppController {
    @Get("/")
    root() {
        return {
            "message": "Book Store API",
            "docs": "/docs",
            "endpoints": {
                "books": "/books",
                "authors": "/authors",
                "auth": "/auth/register, /auth/login",
                "orders": "/orders",
            }
        }
    }

    @Get("/health")
    health_check() {
        return {
            "status": "OK",
        }
    }
}