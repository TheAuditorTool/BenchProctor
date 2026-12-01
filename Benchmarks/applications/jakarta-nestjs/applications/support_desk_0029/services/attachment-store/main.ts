import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { StoreAttachment } from "./attachment_store";
import { ValidateLedger } from "./validate_ledger";
import { FormatEscalation } from "./format_escalation";
import { PublishEscalation } from "./publish_escalation";
import { ValidateProfile } from "./validate_profile";
import { ResolveMacro } from "./resolve_macro";
import { AuditRecord } from "./audit_record";
import { NormalizeCheckpoint } from "./normalize_checkpoint";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, StoreAttachment, ValidateLedger, FormatEscalation, PublishEscalation, ValidateProfile, ResolveMacro, AuditRecord, NormalizeCheckpoint],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(multer().any());
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
