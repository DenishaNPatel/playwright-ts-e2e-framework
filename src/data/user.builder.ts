import { faker, fakerUK } from '@faker-js/faker';

export interface NewUser {
    first_name: string;
    last_name: string;
    email: string;
    password: string;
    phone: string;
    dob: string;
    address: {
        street: string;
        city: string;
        state: string;
        country: string;
        postal_code:string;
    };
}

export function buildUser(overrides: Partial<NewUser> = {}): NewUser {
    const unique= `${Date.now}${faker.string.alphanumeric(5).toLowerCase()}`;
    return {
        first_name: faker.person.firstName(),
        last_name: faker.person.lastName(),
        email: `qa.${unique}@example.com`,
        password: `Qa!${faker.string.alphanumeric(8)}9a`,
        phone: faker.string.numeric(10),
        dob: '1990-05-17',
        address: {
            street: faker.location.streetAddress(),
            city: faker.location.city(),
            state: faker.location.state(),
            country: fakerUK.location.country(),
            postal_code:fakerUK.location.zipCode(),
        },
        ...overrides,
    };
}