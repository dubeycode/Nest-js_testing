import { Controller, Get, HttpCode } from '@nestjs/common';

@Controller('/albums')
export class AlbumsController {
  @Get('/home')
  @HttpCode(201)
  getProfile() {
    return 'Photo featch to the server';
  }
}
