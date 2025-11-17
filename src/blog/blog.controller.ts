import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards, Req } from '@nestjs/common';
import { BlogService } from './blog.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('blogs')
export class BlogController {
  constructor(private blogService: BlogService) {}

 @UseGuards(AuthGuard('jwt'))
@Post()
async create(@Body() body: any, @Req() req: any) {
  console.log('Authenticated User:', req.user); 

  const userId = req.user._id || req.user.id; 
  return this.blogService.create(body.title, body.content, userId);
}

  @Get()
  async findAll() {
    return this.blogService.findAll();
  }

  @UseGuards(AuthGuard('jwt'))
  @Put(':id')
  async update(@Param('id') id: string, @Body() body: any) {
    return this.blogService.update(id, body.title, body.content);
  }

  @UseGuards(AuthGuard('jwt'))
  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.blogService.delete(id);
  }
}
