import { Body, Controller, Delete, Get, Param, Post, Put } from "@nestjs/common";
import { MyFeatureService } from "./my-feature.service.js";
import { CreateUserDto } from "./dto/create-user.dto.js";
import { UpdateUserDto } from "./dto/update-user.dto.js";

@Controller('first-feature') //prefix
export class MyFeatureController {
    constructor(private readonly firstFeatureService: MyFeatureService) {}

    @Get("/show") //localhost:8080/first-feature/show
    getFirstFeature() {
        return "My First Feature";
    }

    @Get("/")
    getUser() {
        return this.firstFeatureService.getUserData();
    }

    @Post("/")
    createUser(@Body() userInput: CreateUserDto) {
        return this.firstFeatureService.createUserData(userInput);
    }

    @Get("/:id")
    getUserById(@Param("id") id: string) {
        return this.firstFeatureService.getUserById(id);
    }

    @Put("/:id")
    updateUser(@Param("id") id: string, @Body() userInput: UpdateUserDto) {
        return this.firstFeatureService.updateUserData(id, userInput);
    }

    @Delete("/:id")
    deleteUser(@Param("id") id: string) {
        return this.firstFeatureService.deleteUserData(id);
    }
}