import { Injectable } from '@nestjs/common';
import type { CreatePostDto, PostResponse } from '@wechange/shared';
import { PrismaService } from '../prisma.service';

@Injectable()
export class PostService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreatePostDto, authorId: number): Promise<PostResponse> {
    const post = await this.prisma.post.create({
      data: {
        content: dto.content,
        imageUrl: dto.imageUrl ?? null,
        type: dto.type ?? 'square',
        authorId,
      },
    });

    return {
      id: post.id,
      content: post.content,
      imageUrl: post.imageUrl,
      type: post.type,
      authorId: post.authorId,
      createdAt: post.createdAt.toISOString(),
      updatedAt: post.updatedAt.toISOString(),
    };
  }
}
