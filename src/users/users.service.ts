import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,
  ) {}

  findAll() {
    return this.userRepo.find();
  }

  findOne(id: number) {
    return this.userRepo.findOneBy({ id });
  }

  create(userData) {
    const user = this.userRepo.create(userData);
    return this.userRepo.save(user);
  }

  update(id: number, userData) {
    return this.userRepo.update(id, userData);
  }

  delete(id: number) {
    return this.userRepo.delete(id);
  }
}
