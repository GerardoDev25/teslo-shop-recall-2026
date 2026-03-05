import {
  createParamDecorator,
  ExecutionContext,
  InternalServerErrorException,
} from '@nestjs/common';
import { User } from '../entities/user.entity';

export const GetUser = createParamDecorator(
  (data: string | undefined, context: ExecutionContext) => {
    const req = context.switchToHttp().getRequest<Express.Request>();

    const user = req.user as User;

    if (!user) {
      throw new InternalServerErrorException('user not found (request)');
    }

    if (data) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-return
      return user[data];
    }

    return user;
  },
);
