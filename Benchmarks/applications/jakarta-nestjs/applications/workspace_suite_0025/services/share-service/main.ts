import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import multer from "multer";

import { GrantShare } from "./share_grant";
import { PublishLedger } from "./publish_ledger";
import { LoadComment } from "./load_comment";
import { ValidateWindow } from "./validate_window";
import { PublishWindow } from "./publish_window";
import { ValidateSnapshot } from "./validate_snapshot";
import { AnnotateLedger } from "./annotate_ledger";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, GrantShare, PublishLedger, LoadComment, ValidateWindow, PublishWindow, ValidateSnapshot, AnnotateLedger],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
