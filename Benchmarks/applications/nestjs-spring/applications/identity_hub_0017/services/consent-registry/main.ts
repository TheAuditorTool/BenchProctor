import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import session from "express-session";
import express from "express";
import multer from "multer";

import { RecordConsent } from "./consent_record";
import { ReconcileConsent } from "./reconcile_consent";
import { AnnotateConsent } from "./annotate_consent";
import { ArchiveWindow } from "./archive_window";
import { AuditConfig } from "./audit_config";
import { EnrichPolicy } from "./enrich_policy";
import { FormatProfile } from "./format_profile";
import { FormatReport } from "./format_report";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [RecordConsent] })
class RecordConsentModule {}

@Module({ controllers: [ReconcileConsent] })
class ReconcileConsentModule {}

@Module({ controllers: [AnnotateConsent] })
class AnnotateConsentModule {}

@Module({ controllers: [ArchiveWindow] })
class ArchiveWindowModule {}

@Module({ controllers: [AuditConfig] })
class AuditConfigModule {}

@Module({ controllers: [EnrichPolicy] })
class EnrichPolicyModule {}

@Module({ controllers: [FormatProfile] })
class FormatProfileModule {}

@Module({ controllers: [FormatReport] })
class FormatReportModule {}

@Module({
  imports: [
    RecordConsentModule,
    ReconcileConsentModule,
    AnnotateConsentModule,
    ArchiveWindowModule,
    AuditConfigModule,
    EnrichPolicyModule,
    FormatProfileModule,
    FormatReportModule,
    RouterModule.register([
      { path: "consent-registry/recordConsent", module: RecordConsentModule },
      { path: "consent-registry/reconcileConsent", module: ReconcileConsentModule },
      { path: "consent-registry/annotateConsent", module: AnnotateConsentModule },
      { path: "consent-registry/archiveWindow", module: ArchiveWindowModule },
      { path: "consent-registry/auditConfig", module: AuditConfigModule },
      { path: "consent-registry/enrichPolicy", module: EnrichPolicyModule },
      { path: "consent-registry/formatProfile", module: FormatProfileModule },
      { path: "consent-registry/formatReport", module: FormatReportModule },
    ]),
  ],
  controllers: [HealthController],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
