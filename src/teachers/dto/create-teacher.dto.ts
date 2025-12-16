import {
  IsNotEmpty,
  IsEmail,
  IsOptional,
  IsUUID,
  MinLength,
  MaxLength,
  IsString,
} from 'class-validator';

export class CreateTeacherDto {
  @IsNotEmpty()
  @IsString()
  @MinLength(3)
  @MaxLength(20)
  name: string;

  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsOptional()
  @IsUUID('4', { each: true })
  courseIds?: string[];
}
