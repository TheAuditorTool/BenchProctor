import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import cookieParser from "cookie-parser";

import { AppendAudit } from "./audit_append";
import { PruneProfile } from "./prune_profile";
import { LoadManifest } from "./load_manifest";
import { RotateHeader } from "./rotate_header";
import { RenderLedger } from "./render_ledger";
import { ExportSecret } from "./export_secret";
import { EnrichTenant } from "./enrich_tenant";
import { AuditBatch } from "./audit_batch";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, AppendAudit, PruneProfile, LoadManifest, RotateHeader, RenderLedger, ExportSecret, EnrichTenant, AuditBatch],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
