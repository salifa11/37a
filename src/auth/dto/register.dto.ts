import { OmitType } from '@nestjs/mapped-types';
import { CreateUserDto } from '../../users/dto/create-user.dto.js';

// Same rules as CreateUserDto, minus `role`: a visitor must not be able to
// register as an admin.
export class RegisterDto extends OmitType(CreateUserDto, ['role'] as const) {}
