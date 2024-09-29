import { User, UserSession } from "@prisma/client";

export type LoginResponse = {
    user: User;
    session: UserSession;
}