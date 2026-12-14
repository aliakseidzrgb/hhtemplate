import { Controller, Get } from '@nestjs/common';

@Controller('health')
export class AppController {
  @Get()
  ping(): string {
    return 'ok';
  }
}
