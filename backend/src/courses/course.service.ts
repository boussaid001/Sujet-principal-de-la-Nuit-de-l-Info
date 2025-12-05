import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Course, CourseDocument } from '../schemas/course.schema';
import { CreateCourseDto, UpdateCourseDto, QueryCoursesDto } from '../dto/course.dto';

@Injectable()
export class CourseService {
    constructor(
        @InjectModel(Course.name) private courseModel: Model<CourseDocument>,
    ) { }

    async findAll(query: QueryCoursesDto): Promise<Course[]> {
        const filter: any = { isActive: true };

        if (query.category) {
            filter.category = query.category;
        }

        if (query.level) {
            filter.level = query.level;
        }

        if (query.search) {
            filter.$or = [
                { title: { $regex: query.search, $options: 'i' } },
                { description: { $regex: query.search, $options: 'i' } },
                { instructor: { $regex: query.search, $options: 'i' } },
            ];
        }

        return this.courseModel.find(filter).sort({ createdAt: -1 }).exec();
    }

    async findOne(id: string): Promise<Course> {
        const course = await this.courseModel.findById(id).exec();
        if (!course) {
            throw new NotFoundException('Course not found');
        }
        return course;
    }

    async create(createCourseDto: CreateCourseDto): Promise<Course> {
        const course = new this.courseModel(createCourseDto);
        return course.save();
    }

    async update(id: string, updateCourseDto: UpdateCourseDto): Promise<Course> {
        const course = await this.courseModel
            .findByIdAndUpdate(id, updateCourseDto, { new: true })
            .exec();

        if (!course) {
            throw new NotFoundException('Course not found');
        }

        return course;
    }

    async delete(id: string): Promise<void> {
        const result = await this.courseModel.findByIdAndDelete(id).exec();
        if (!result) {
            throw new NotFoundException('Course not found');
        }
    }
}
