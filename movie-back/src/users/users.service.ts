import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
/* import { UpdateUserDto } from './dto/update-user.dto'; //не делаем пока что, так как не реализовали логику обновления юзера, но в будущем может понадобиться */
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private readonly prismaService: PrismaService) {} //экземпляр класса PrismaService, который будет использоваться для взаимодействия с базой данных

  async create(dto: CreateUserDto) {
    return this.prismaService.user.create({
      data: dto,
    });
  }

  async findAll() {
   return this.prismaService.user.findMany();
  }

  async findOne(id: string) {
    return this.prismaService.user.findUnique({
      where: { id },
    });
  }

 /*  async update(id: string, updateUserDto: UpdateUserDto) {
    return this.prismaService.user.update({
      where: { id },
      data: updateUserDto,
    });
  }
 */
  async remove(id: string) {
    return this.prismaService.user.delete({
      where: { id },
    });
  }

async getProfile(id: string) {
   const user = await this.prismaService.user.findUnique({
     where: { id },
     select: {
       id: true,
       email: true,
       name: true,
       role: true,
       createdAt: true,
       reviews: {
         select: {
           id: true,
           rating: true,
           comment: true,
           movie: {
             select: { id: true, title: true },
           },
           createdAt: true,
         },
         orderBy: { createdAt: 'desc' },
       },
     },
   });


   if (!user) throw new NotFoundException('Пользователь не найден');
   return user;
 }



}
