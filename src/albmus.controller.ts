import { Controller, Get, HttpCode ,HttpStatus} from '@nestjs/common';

@Controller('/albums')
export class AlbumsController {
  @Get('/home')
  @HttpCode(HttpStatus.OK)
  getProfile() {
    return 'Photo featch to the server';
  }
}
