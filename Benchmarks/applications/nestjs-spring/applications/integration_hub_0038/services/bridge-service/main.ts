import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { BridgeQueue } from "./queue_bridge";
import { FetchDigest } from "./fetch_digest";
import { CompactReport } from "./compact_report";
import { AuditHeader } from "./audit_header";
import { FetchReport } from "./fetch_report";
import { AnnotateBundle } from "./annotate_bundle";
import { ArchivePartner } from "./archive_partner";
import { FormatRoster } from "./format_roster";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, BridgeQueue, FetchDigest, CompactReport, AuditHeader, FetchReport, AnnotateBundle, ArchivePartner, FormatRoster],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
