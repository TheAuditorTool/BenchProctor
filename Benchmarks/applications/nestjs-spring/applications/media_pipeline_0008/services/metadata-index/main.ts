import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { IndexMetadata } from "./metadata_index";
import { VerifyThreshold } from "./verify_threshold";
import { RotateSnapshot } from "./rotate_snapshot";
import { ExportWindow } from "./export_window";
import { LoadReport } from "./load_report";
import { ExportProfile } from "./export_profile";
import { FetchDigest } from "./fetch_digest";
import { ResolveDigest } from "./resolve_digest";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, IndexMetadata, VerifyThreshold, RotateSnapshot, ExportWindow, LoadReport, ExportProfile, FetchDigest, ResolveDigest],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(multer().any());
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
