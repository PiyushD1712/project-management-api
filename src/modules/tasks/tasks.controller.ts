import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task-dto';
import { UpdateTaskDto } from './dto/update-task-dto';

@Controller('')
export class TasksController {
    constructor(private taskService:TasksService){}

    @Post('projects/:projectId/tasks')
    createTask(@Param('projectId',ParseIntPipe) projectId:number,@Body() dto:CreateTaskDto){
        return this.taskService.createTask(projectId,dto);
    }

    @Patch('tasks/:id')
    update( @Param('id', ParseIntPipe) id: number, @Body() dto: UpdateTaskDto,) {
        return this.taskService.updateTask(id, dto);
    }

    @Get('tasks/:id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.taskService.findTaskById(id);
    }
    
    @Get('projects/:projectId/tasks')
    findByProject( @Param('projectId', ParseIntPipe) projectId: number, @Query('status') status?: string, @Query('assignee') assignee?: string) {
        return this.taskService.findTaskByProject(
            projectId,
            status,
            assignee ? Number(assignee) : undefined,
        );
    }
}
