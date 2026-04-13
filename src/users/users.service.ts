import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
    private users = [
        {
            id: 1,
            nombre: "Juan Perez",
            email: "juan@example.com"
        },
        {
            id: 2,
            nombre: "Maria Lopez",
            email: "maria@example.com"
        },
        {
            id: 3,
            nombre: "Carlos Gomez",
            email: "carlos@example.com"
        },
    ];

    findAll() {
        return this.users;
    }

    finOne(id: string) {
        return this.users.find(user => user.id === +id);
    }
}
