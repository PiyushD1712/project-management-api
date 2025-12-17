import { TaskResponseDto } from "src/modules/tasks/dto/task-response-dto";

export class ResponseProjectDto {
    id: number;
    title: string;
    description: string|null;
    ownerId: number;
    createdAt: Date;
    tasks: TaskResponseDto[];
}
