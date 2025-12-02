import { Controller, Get, Post, Put, Delete, Patch, Req } from '@nestjs/common';
import type { Request } from 'express';

@Controller('/users')
export class UserController {
  @Post('/profile')
  getProfile(@Req() req: Request) {
    return {
      hello: 'world',
    };
  }
}
