import { User, UserSession } from ".";

export type LoginResponse = {
    user: User;
    session: UserSession;
};
