import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { SubmitInvoice } from "./invoice_intake";
import { ArchiveReceipt } from "./archive_receipt";
import { SummarizeRoster } from "./summarize_roster";
import { AnnotateThreshold } from "./annotate_threshold";
import { ValidateThreshold } from "./validate_threshold";
import { MergeConfig } from "./merge_config";
import { CollectStatement } from "./collect_statement";
import { RotateRecord } from "./rotate_record";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [SubmitInvoice] })
class SubmitInvoiceModule {}

@Module({ controllers: [ArchiveReceipt] })
class ArchiveReceiptModule {}

@Module({ controllers: [SummarizeRoster] })
class SummarizeRosterModule {}

@Module({ controllers: [AnnotateThreshold] })
class AnnotateThresholdModule {}

@Module({ controllers: [ValidateThreshold] })
class ValidateThresholdModule {}

@Module({ controllers: [MergeConfig] })
class MergeConfigModule {}

@Module({ controllers: [CollectStatement] })
class CollectStatementModule {}

@Module({ controllers: [RotateRecord] })
class RotateRecordModule {}

@Module({
  imports: [
    SubmitInvoiceModule,
    ArchiveReceiptModule,
    SummarizeRosterModule,
    AnnotateThresholdModule,
    ValidateThresholdModule,
    MergeConfigModule,
    CollectStatementModule,
    RotateRecordModule,
    RouterModule.register([
      { path: "billing-api/submitInvoice", module: SubmitInvoiceModule },
      { path: "billing-api/archiveReceipt", module: ArchiveReceiptModule },
      { path: "billing-api/summarizeRoster", module: SummarizeRosterModule },
      { path: "billing-api/annotateThreshold", module: AnnotateThresholdModule },
      { path: "billing-api/validateThreshold", module: ValidateThresholdModule },
      { path: "billing-api/mergeConfig", module: MergeConfigModule },
      { path: "billing-api/collectStatement", module: CollectStatementModule },
      { path: "billing-api/rotateRecord", module: RotateRecordModule },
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
