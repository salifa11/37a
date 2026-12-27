import { INestApplication, ValidationPipe } from '@nestjs/common';
import { requestLogger } from './common/middleware/request-logger.middleware.js';
import { AllExceptionsFilter } from './common/filters/all-exceptions.fliter.js';

// Shared by main.ts and the e2e tests, so tests run the same app as production.
export function configureApp(app: INestApplication) {
  app.useGlobalFilters(new AllExceptionsFilter());

  // Before the other middleware, so it also sees requests that fail later (bad JSON, 404, ...).
  app.use(requestLogger);

  app.setGlobalPrefix('api/v1');

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );
}