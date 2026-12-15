import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { GrantShare } from "./share_grant";
import { FormatLedger } from "./format_ledger";
import { EnrichDigest } from "./enrich_digest";
import { ExportConfig } from "./export_config";
import { AuditCheckpoint } from "./audit_checkpoint";
import { AuditReport } from "./audit_report";
import { BuildWindow } from "./build_window";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [GrantShare] })
class GrantShareModule {}

@Module({ controllers: [FormatLedger] })
class FormatLedgerModule {}

@Module({ controllers: [EnrichDigest] })
class EnrichDigestModule {}

@Module({ controllers: [ExportConfig] })
class ExportConfigModule {}

@Module({ controllers: [AuditCheckpoint] })
class AuditCheckpointModule {}

@Module({ controllers: [AuditReport] })
class AuditReportModule {}

@Module({ controllers: [BuildWindow] })
class BuildWindowModule {}

@Module({
  imports: [
    GrantShareModule,
    FormatLedgerModule,
    EnrichDigestModule,
    ExportConfigModule,
    AuditCheckpointModule,
    AuditReportModule,
    BuildWindowModule,
    RouterModule.register([
      { path: "share-service/grantShare", module: GrantShareModule },
      { path: "share-service/formatLedger", module: FormatLedgerModule },
      { path: "share-service/enrichDigest", module: EnrichDigestModule },
      { path: "share-service/exportConfig", module: ExportConfigModule },
      { path: "share-service/auditCheckpoint", module: AuditCheckpointModule },
      { path: "share-service/auditReport", module: AuditReportModule },
      { path: "share-service/buildWindow", module: BuildWindowModule },
    ]),
  ],
  controllers: [HealthController],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
