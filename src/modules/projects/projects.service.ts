import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProjectDto } from './dto/create-project-dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { ResponseProjectDto } from './dto/response-project-dto';

@Injectable()
export class ProjectsService {
    constructor(private prisma:PrismaService){}

    createProject(dto: CreateProjectDto) {
        return this.prisma.project.create({
            data:dto
        });
    }

    async findAllProjects() {
        return this.prisma.project.findMany();
    }

    async findProjectById(id:number):Promise<ResponseProjectDto>{
        const project = await this.prisma.project.findUnique({
            where: {id},
            include:{
                tasks:true,
            },
        });
        if(!project){
            throw new NotFoundException("Project Not Found");
        }
        return {
            id: project.id,
            title: project.title,
            description: project.description,
            ownerId: project.ownerId,
            createdAt: project.createdAt,
            tasks: project.tasks.map(task=>({
                id: task.id,
                title: task.title,
                status: task.status,
                dueDate: task.dueDate,
                assigneeId: task.assigneeId,
                createdAt: task.createdAt,
            })),
        };
    }
}
