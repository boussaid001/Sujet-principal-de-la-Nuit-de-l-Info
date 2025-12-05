import { IsString, IsNotEmpty, IsEnum, IsNumber, IsOptional, Min, Max } from 'class-validator';

export class CreateCourseDto {
    @IsString()
    @IsNotEmpty()
    title: string;

    @IsString()
    @IsNotEmpty()
    instructor: string;

    @IsString()
    @IsNotEmpty()
    description: string;

    @IsEnum(['beginner', 'intermediate', 'advanced'])
    level: string;

    @IsString()
    @IsNotEmpty()
    duration: string;

    @IsNumber()
    @IsOptional()
    students?: number;

    @IsNumber()
    @IsOptional()
    @Min(0)
    @Max(5)
    rating?: number;

    @IsString()
    @IsOptional()
    image?: string;

    @IsString()
    @IsNotEmpty()
    category: string;

    @IsNumber()
    @IsOptional()
    price?: number;
}

export class UpdateCourseDto {
    @IsString()
    @IsOptional()
    title?: string;

    @IsString()
    @IsOptional()
    instructor?: string;

    @IsString()
    @IsOptional()
    description?: string;

    @IsEnum(['beginner', 'intermediate', 'advanced'])
    @IsOptional()
    level?: string;

    @IsString()
    @IsOptional()
    duration?: string;

    @IsNumber()
    @IsOptional()
    students?: number;

    @IsNumber()
    @IsOptional()
    @Min(0)
    @Max(5)
    rating?: number;

    @IsString()
    @IsOptional()
    image?: string;

    @IsString()
    @IsOptional()
    category?: string;

    @IsNumber()
    @IsOptional()
    price?: number;
}

export class QueryCoursesDto {
    @IsString()
    @IsOptional()
    category?: string;

    @IsEnum(['beginner', 'intermediate', 'advanced'])
    @IsOptional()
    level?: string;

    @IsString()
    @IsOptional()
    search?: string;
}
