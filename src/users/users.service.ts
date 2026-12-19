import { BadRequestException, HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';

@Injectable()
export class UsersService {
  create(createUserDto: CreateUserDto) {
    const { email, password } = createUserDto;
    if(email !== "admin@admin.com"){
      throw new HttpException(
        "Email is not valid", 
        HttpStatus.BAD_REQUEST
      );
    }
    if(password !== "admin123"){
      throw new BadRequestException("Password is not valid");
    }
    return "User saved";
  }

  findAll() {
    return `This action returns all users`;
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}