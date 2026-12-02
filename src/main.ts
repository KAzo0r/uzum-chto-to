import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors();
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  const config = new DocumentBuilder()
    .setTitle('Uzum Market API')
    .setDescription(
      `## 🛒 Uzum Market REST API Server
* **Auth**: Ro'yxatdan o'tish (\`POST /auth/register\`) va Kirish (\`POST /auth/login\`).
* **Products**: Barcha mahsulotlar (\`GET /products\`), ID bo'yicha mahsulot (\`GET /products/:id\`), Yangi mahsulot qo'shish (\`POST /products\`).

### 🔑 Autentifikatsiya:
\`POST /products\` endpointi uchun **Authorize** tugmasini bosib, Login yoki Register dan olingan **accessToken** ni kiriting.`,
    )
    .setVersion('1.0.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document, {
    customSiteTitle: 'Uzum Market API Docs',
    swaggerOptions: {
      persistAuthorization: true,
      docExpansion: 'list',
      filter: true,
    },
  });

  const httpAdapter = app.getHttpAdapter();
  httpAdapter.get('/', (_req: any, res: any) => {
    res.redirect('/api/docs');
  });

  const PORT = process.env.PORT || 3001;
  await app.listen(PORT);
  console.log(`🚀 Uzum Market Server ishga tushdi: http://localhost:${PORT}`);
  console.log(`📚 Swagger UI: http://localhost:${PORT}/api/docs`);
}

bootstrap();
