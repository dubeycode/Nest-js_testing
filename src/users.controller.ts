import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Patch,
  Req,
  Redirect,
  HttpCode,
} from '@nestjs/common';

import type { Request } from 'express';

@Controller('/users')
export class UserController {
  @Post('/profile')
  @Redirect('/users/account')
  getProfile(@Req() req: Request) {
    const rn = Math.random() * 10 + 1;
    if (rn < 5) {
      return {
        url: '/users/account',
        statusCode: 302,
      };
    } else {
      return {
        url: '/users/wallet',
        statusCode: 302,
      };
    }
  }

  @Get('/account')
  redirectRoute() {
    return 'Working account';
  }

  @Get('/wallet')
  redirectWallet() {
    return 'Working wallet';
  }
}
