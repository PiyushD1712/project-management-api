import { Body, Controller, Post ,Get,Param} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user-dto';
import { UserService } from './user.service';


@Controller('user')
export class UserController {
    constructor(private service:UserService){}

    @Post('')
    createUser(@Body() dto:CreateUserDto){
        return this.service.createUser(dto);
    }
    @Get('')
    findAll(){
        return this.service.findAll();
    }
    @Get(':id')
    findById(@Param('id') id:number){
        return this.service.findById(Number(id));
    }
}
