import {
  Body,
  Controller,
  HttpException,
  HttpStatus,
  Inject,
  Post,
} from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { UserDTO } from './user.dto';
import { firstValueFrom } from 'rxjs';

@Controller('user')
export class UserController {
  constructor(@Inject('USER_SERVICE') private userClient: ClientProxy) {}

  @Post('create_user')
  async create_user(@Body() userDto: UserDTO) {
    const result = await firstValueFrom(
      this.userClient.send({ cmd: 'create_user' }, userDto),
    );

    if (result.error)
      throw new HttpException(result.error, HttpStatus.BAD_REQUEST);

    return {
      message: 'Usuário criado com sucesso!',
      data: result,
    };
  }
}
