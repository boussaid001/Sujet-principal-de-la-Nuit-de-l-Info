import { Controller, Get, Post, Patch, Delete, Body, Param, Query } from '@nestjs/common';
import { CourseService } from './course.service';
import { CreateCourseDto, UpdateCourseDto, QueryCoursesDto } from '../dto/course.dto';

@Controller('courses')
export class CourseController {
    constructor(private readonly courseService: CourseService) { }

    @Get()
    findAll(@Query() query: QueryCoursesDto) {
        return this.courseService.findAll(query);
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.courseService.findOne(id);
    }

    @Post()
    create(@Body() createCourseDto: CreateCourseDto) {
        return this.courseService.create(createCourseDto);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() updateCourseDto: UpdateCourseDto) {
        return this.courseService.update(id, updateCourseDto);
    }

    @Delete(':id')
    delete(@Param('id') id: string) {
        return this.courseService.delete(id);
    }
}
