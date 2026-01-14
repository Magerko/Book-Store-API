import {User, UserRole} from "../../generated/prisma/client";
import {Exclude} from "class-transformer";
import {ApiHideProperty, ApiProperty} from "@nestjs/swagger";

export class UserEntity implements User {
    id: number;
    username: string;
    email: string;

    @ApiProperty({ enum: UserRole })
    role: UserRole;

    @Exclude()
    @ApiHideProperty()
    password: string;

    constructor(partial: Partial<UserEntity>) {
        Object.assign(this, partial);
    }
}