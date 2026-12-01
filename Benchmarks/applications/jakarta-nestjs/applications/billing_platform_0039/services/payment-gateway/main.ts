import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { CapturePayment } from "./payment_capture";
import { NormalizeSnapshot } from "./normalize_snapshot";
import { FetchSummary } from "./fetch_summary";
import { BuildHeader } from "./build_header";
import { EnrichRoster } from "./enrich_roster";
import { ResolveRecord } from "./resolve_record";
import { AuditDigest } from "./audit_digest";
import { AnnotateProfile } from "./annotate_profile";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, CapturePayment, NormalizeSnapshot, FetchSummary, BuildHeader, EnrichRoster, ResolveRecord, AuditDigest, AnnotateProfile],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
