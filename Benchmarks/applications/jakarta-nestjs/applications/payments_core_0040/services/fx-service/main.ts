import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import cookieParser from "cookie-parser";

import { ConvertFx } from "./fx_convert";
import { NormalizeRecord } from "./normalize_record";
import { ArchiveThreshold } from "./archive_threshold";
import { NormalizeHeader } from "./normalize_header";
import { FormatDigest } from "./format_digest";
import { ArchiveSnapshot } from "./archive_snapshot";
import { BuildReport } from "./build_report";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, ConvertFx, NormalizeRecord, ArchiveThreshold, NormalizeHeader, FormatDigest, ArchiveSnapshot, BuildReport],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
