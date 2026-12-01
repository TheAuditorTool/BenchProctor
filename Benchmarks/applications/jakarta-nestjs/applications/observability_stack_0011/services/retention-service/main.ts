import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import cookieParser from "cookie-parser";

import { SweepRetention } from "./retention_sweep";
import { CollectReport } from "./collect_report";
import { AuditIndex } from "./audit_index";
import { ValidateHeader } from "./validate_header";
import { LoadProfile } from "./load_profile";
import { ResolveTrace } from "./resolve_trace";
import { BuildCheckpoint } from "./build_checkpoint";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, SweepRetention, CollectReport, AuditIndex, ValidateHeader, LoadProfile, ResolveTrace, BuildCheckpoint],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
