import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { RegisterPartner } from "./partner_register";
import { BuildSnapshot } from "./build_snapshot";
import { LoadManifest } from "./load_manifest";
import { SummarizeWebhook } from "./summarize_webhook";
import { NormalizePolicy } from "./normalize_policy";
import { SummarizeCheckpoint } from "./summarize_checkpoint";
import { CompactCheckpoint } from "./compact_checkpoint";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RegisterPartner, BuildSnapshot, LoadManifest, SummarizeWebhook, NormalizePolicy, SummarizeCheckpoint, CompactCheckpoint],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
