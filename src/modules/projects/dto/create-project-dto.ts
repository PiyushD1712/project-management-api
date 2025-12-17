import { IsOptional, IsString , IsInt } from "class-validator";

export class CreateProjectDto {
    @IsString()
    title:string;

    @IsOptional()
    @IsString()
    description?:string;

    @IsInt()
    ownerId: number;
}
