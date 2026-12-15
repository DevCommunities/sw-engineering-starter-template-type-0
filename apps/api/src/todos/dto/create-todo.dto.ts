import { IsBoolean, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateTodoDto {
  @IsString()
  @MaxLength(200)
  title!: string;

  @IsBoolean()
  @IsOptional()
  completed?: boolean;
}
