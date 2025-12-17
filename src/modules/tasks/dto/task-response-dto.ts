export class TaskResponseDto {
    id: number;
    title: string;
    status: string;
    dueDate: Date|null;
    assigneeId: number|null;
    createdAt: Date;
}
