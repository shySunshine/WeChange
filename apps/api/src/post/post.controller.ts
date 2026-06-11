import { Body, Controller, Post } from '@nestjs/common';
import type { CreatePostDto, PostResponse } from '@wechange/shared';
import { PostService } from './post.service';

@Controller('posts')
export class PostController {
  constructor(private readonly postService: PostService) {}

  @Post()
  async create(@Body() dto: CreatePostDto): Promise<PostResponse> {
    // TODO: replace with real auth — for now use a hardcoded user ID
    const authorId = 1;
    return this.postService.create(dto, authorId);
  }
}
