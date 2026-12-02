import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, MinLength } from 'class-validator';

export class LoginDto {
  @ApiProperty({ example: 'ali@uzum.uz', description: 'Email manzili' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'secret123', minLength: 6, description: 'Parol' })
  @IsString()
  @MinLength(6)
  password: string;
}
