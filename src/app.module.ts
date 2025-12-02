import { Module } from '@nestjs/common';

import { UserController } from './users.controller';

import { AlbumsController } from './albmus.controller';

@Module({
  controllers: [UserController, AlbumsController],
})
export class AppModule {}
