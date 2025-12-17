import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { PrismaModule } from 'src/prisma/prisma.module';
import { ProjectsModule } from '../projects/projects.module';
import { TasksModule } from '../tasks/tasks.module';

@Module({
  imports:[PrismaModule, ProjectsModule,TasksModule],
  providers: [UserService],
  controllers:[UserController]
})
export class UserModule {}
