import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { CreateProjectDto } from './dto/create-project-dto';

@Controller('projects')
export class ProjectsController {
    constructor(private service:ProjectsService){}

    @Post('')
    createProject(@Body() dto:CreateProjectDto){
        return this.service.createProject(dto);
    }

    @Get('')
    findAllProjects(){
        return this.service.findAllProjects();
    }
    
    @Get(':id')
    findProjectById(@Param('id') id:number){
        return this.service.findProjectById(Number(id));
    }

}
