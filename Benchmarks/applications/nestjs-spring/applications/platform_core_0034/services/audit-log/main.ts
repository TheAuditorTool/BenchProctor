import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { AppendAudit } from "./audit_append";
import { ValidateDigest } from "./validate_digest";
import { RotateSnapshot } from "./rotate_snapshot";
import { ValidateBatch } from "./validate_batch";
import { ArchiveLedger } from "./archive_ledger";
import { FormatWindow } from "./format_window";
import { ResolveSnapshot } from "./resolve_snapshot";
import { ResolveSecret } from "./resolve_secret";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, AppendAudit, ValidateDigest, RotateSnapshot, ValidateBatch, ArchiveLedger, FormatWindow, ResolveSnapshot, ResolveSecret],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
