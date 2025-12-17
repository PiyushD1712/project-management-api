import { IsInt, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreateTaskDto {

    @IsString()
    @IsNotEmpty()
    title:string;

    @IsOptional()
    @IsString()
    description?:string;

    @IsOptional()
    dueDate?:Date;

    @IsInt()
    @IsNotEmpty()
    assigneeId:number;
}
