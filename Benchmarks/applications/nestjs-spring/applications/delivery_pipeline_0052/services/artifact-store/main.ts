import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { PublishArtifact } from "./artifact_publish";
import { AuditHeader } from "./audit_header";
import { FormatPolicy } from "./format_policy";
import { BuildArtifact } from "./build_artifact";
import { EnrichSchedule } from "./enrich_schedule";
import { EnrichSnapshot } from "./enrich_snapshot";
import { CompactCheckpoint } from "./compact_checkpoint";
import { BuildRoster } from "./build_roster";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, PublishArtifact, AuditHeader, FormatPolicy, BuildArtifact, EnrichSchedule, EnrichSnapshot, CompactCheckpoint, BuildRoster],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
