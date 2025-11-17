import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Blog } from './schemas/blog.schema';

@Injectable()
export class BlogService {
  constructor(@InjectModel(Blog.name) private blogModel: Model<Blog>) {}

  async create(title: string, content: string, authorId: string) {
    const blog = new this.blogModel({ title, content, authorId });
    return blog.save();
  }

  async findAll() {
    return this.blogModel.find().sort({ createdAt: -1 });
  }

  async update(id: string, title: string, content: string) {
    return this.blogModel.findByIdAndUpdate(id, { title, content }, { new: true });
  }

  async delete(id: string) {
    return this.blogModel.findByIdAndDelete(id);
  }
}
