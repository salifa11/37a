import {
    IsEmail,
    IsNotEmpty,
    IsString,
    MinLength,
    MaxLength,
    IsOptional
} from 'class-validator';

export class CreateUserDto {
    @IsNotEmpty()
    @IsString({ message: "Name string ma hala" })
    name: string;

    @IsNotEmpty()
    @IsEmail()
    email: string;

    @IsNotEmpty()
    @IsString()
    @MinLength(8)
    @MaxLength(20)
    password: string;

    @IsOptional()
    @IsString()
    role?: string;
}
