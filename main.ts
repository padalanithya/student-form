import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors();

  const config = new DocumentBuilder()
    .setTitle('My API')
    .setDescription('API description')
    .setVersion('1.0')
    .addTag('api')
    .build();

  // 👇 THIS is what was missing
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document); // now available at http://localhost:5000/docs

  const port = parseInt(process.env.PORT||'5000',10)
  await app.listen(port);

  Logger.log(`🚀 Application is running on: http://localhost:${port}`);
  Logger.log(`📖 Swagger documentation available at: http://localhost:${port}/docs`);
}

bootstrap();
