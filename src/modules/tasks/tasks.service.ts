import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateTaskDto } from './dto/create-task-dto';
import { UpdateTaskDto } from './dto/update-task-dto';

@Injectable()
export class TasksService {
    constructor(private prisma:PrismaService){}

    async createTask(projectId: number, dto: CreateTaskDto) {
    const project = await this.prisma.project.findUnique({
      where: { id: projectId },
    });

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    if (dto.assigneeId) {
      const user = await this.prisma.user.findUnique({
        where: { id: dto.assigneeId },
      });

      if (!user) {
        throw new NotFoundException('Assignee not found');
      }
    }

    return this.prisma.task.create({
      data: {
        title: dto.title,
        description: dto.description,
        dueDate: dto.dueDate,
        assigneeId: dto.assigneeId,
        projectId,
      },
    });
  }
    updateTask(id: number, dto: UpdateTaskDto) {
        return this.prisma.task.update({
            where: { id },
            data: {
                title: dto.title,
                description: dto.description,
                status: dto.status,
                assigneeId: dto.assigneeId,
            },
        });
    }
    findTaskById(id: number) {
        return this.prisma.task.findUnique({
            where: { id },
            include: {
                project: true,
                assignee: true,
            },
        });
    }
    findTaskByProject( projectId: number, status?: string, assigneeId?: number,) {
        return this.prisma.task.findMany({
            where: {
                projectId,
                status: status ?? undefined,
                assigneeId: assigneeId ?? undefined,
            },
        });
    }
}
