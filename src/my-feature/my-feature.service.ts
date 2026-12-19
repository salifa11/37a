import { Injectable, NotFoundException } from "@nestjs/common";
import { User } from "./entity/user.entity.js";
import { CreateUserDto } from "./dto/create-user.dto.js";
import { UpdateUserDto } from "./dto/update-user.dto.js";

@Injectable()
export class MyFeatureService {
    getUserData() {
        return User;
    }

    createUserData(userData: CreateUserDto) {
        const newUser = {
            id: User.length + 1,
            name: userData.name ?? "Default Name",
            email: userData.email ?? "Default Email"
        };
        User.push(newUser);
        return newUser;
    }

    getUserById(id: string) {
        const user = User.find((u) => u.id === Number(id));
        if (!user) {
            throw new NotFoundException("User not found");
        }
        return user;
    }

    updateUserData(id: string, userInput: UpdateUserDto) {
        const user = this.getUserById(id);
        user.name = userInput.name ?? user.name;
        user.email = userInput.email ?? user.email;
        return user;
    }

    deleteUserData(id: string) {
        return id === "123" ? "Deleted" : "Not Deleted";
    }
}