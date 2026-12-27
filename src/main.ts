import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { configureApp } from './app.setup.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  configureApp(app);
  await app.listen(app.get(ConfigService).get<number>('PORT', 8080));

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, //strip unwanted properties
      transform: true, // DTO transfromation
      transformOptions: {
        enableImplicitConversion: true, //type converstion
      },
    }),
  )
  app.setGlobalPrefix('api/v1');

}
await bootstrap();
