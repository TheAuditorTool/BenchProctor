import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { RegisterPartner } from "./partner_register";
import { RotateSnapshot } from "./rotate_snapshot";
import { ValidateThreshold } from "./validate_threshold";
import { CompactManifest } from "./compact_manifest";
import { ValidateDigest } from "./validate_digest";
import { SummarizeRecord } from "./summarize_record";
import { RenderWebhook } from "./render_webhook";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RegisterPartner, RotateSnapshot, ValidateThreshold, CompactManifest, ValidateDigest, SummarizeRecord, RenderWebhook],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
