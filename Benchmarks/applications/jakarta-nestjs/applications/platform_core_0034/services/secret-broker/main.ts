import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { FetchSecret } from "./secret_fetch";
import { ExportRoster } from "./export_roster";
import { AuditBatch } from "./audit_batch";
import { FormatReport } from "./format_report";
import { VerifyManifest } from "./verify_manifest";
import { ValidateReport } from "./validate_report";
import { RenderRoster } from "./render_roster";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, FetchSecret, ExportRoster, AuditBatch, FormatReport, VerifyManifest, ValidateReport, RenderRoster],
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
