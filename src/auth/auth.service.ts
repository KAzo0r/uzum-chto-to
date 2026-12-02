import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

export interface UserRecord {
  id: number;
  fullName: string;
  email: string;
  passwordHash: string;
}

@Injectable()
export class AuthService {
  private users: UserRecord[] = [];
  private nextId = 1;

  constructor(private readonly jwtService: JwtService) {}

  async register(dto: RegisterDto) {
    const existing = this.users.find((u) => u.email === dto.email);
    if (existing) {
      throw new ConflictException('Bu email bilan foydalanuvchi mavjud');
    }

    const passwordHash = await bcrypt.hash(dto.password, 10);
    const user: UserRecord = {
      id: this.nextId++,
      fullName: dto.fullName,
      email: dto.email,
      passwordHash,
    };
    this.users.push(user);

    const accessToken = this.jwtService.sign({
      sub: user.id,
      email: user.email,
    });

    return {
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
      },
      accessToken,
    };
  }

  async login(dto: LoginDto) {
    const user = this.users.find((u) => u.email === dto.email);
    if (!user) {
      throw new UnauthorizedException('Email yoki parol noto‘g‘ri');
    }

    const isMatch = await bcrypt.compare(dto.password, user.passwordHash);
    if (!isMatch) {
      throw new UnauthorizedException('Email yoki parol noto‘g‘ri');
    }

    const accessToken = this.jwtService.sign({
      sub: user.id,
      email: user.email,
    });

    return {
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
      },
      accessToken,
    };
  }
}
