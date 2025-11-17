import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './schemas/user.schema';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
    private jwtService: JwtService
  ) {}

async register(name: string, email: string, password: string) {
  const hashed = await bcrypt.hash(password, 10);
  const user = new this.userModel({ name, email, password: hashed });
  const savedUser = await user.save();

  return {
    message: 'User registered successfully',
    user: {
      id: savedUser._id,
      name: savedUser.name,
      email: savedUser.email,
    },
  };
}

  async login(email: string, password: string) {
    const user = await this.userModel.findOne({ email });
    if (!user) throw new UnauthorizedException('Invalid credentials');
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new UnauthorizedException('Invalid credentials');

    const payload = { id: user._id, email: user.email };
    const token = this.jwtService.sign(payload);
    return { 
          message: 'User logged in successfully',
        token
    };
  }
}
