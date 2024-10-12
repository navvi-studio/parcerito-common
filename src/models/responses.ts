import { Customer, UserSession } from ".";

export type LoginResponse = {
    customer: Customer;
    session: UserSession;
};
