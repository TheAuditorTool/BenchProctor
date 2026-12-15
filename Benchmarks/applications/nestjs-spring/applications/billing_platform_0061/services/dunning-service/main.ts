import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import session from "express-session";
import express from "express";
import cookieParser from "cookie-parser";

import { SendDunningNotice } from "./dunning_notice";
import { LoadPolicy } from "./load_policy";
import { MergeStatement } from "./merge_statement";
import { ExportLedger } from "./export_ledger";
import { VerifyDigest } from "./verify_digest";
import { SummarizeCheckpoint } from "./summarize_checkpoint";
import { AnnotateReceipt } from "./annotate_receipt";
import { CollectBatch } from "./collect_batch";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [SendDunningNotice] })
class SendDunningNoticeModule {}

@Module({ controllers: [LoadPolicy] })
class LoadPolicyModule {}

@Module({ controllers: [MergeStatement] })
class MergeStatementModule {}

@Module({ controllers: [ExportLedger] })
class ExportLedgerModule {}

@Module({ controllers: [VerifyDigest] })
class VerifyDigestModule {}

@Module({ controllers: [SummarizeCheckpoint] })
class SummarizeCheckpointModule {}

@Module({ controllers: [AnnotateReceipt] })
class AnnotateReceiptModule {}

@Module({ controllers: [CollectBatch] })
class CollectBatchModule {}

@Module({
  imports: [
    SendDunningNoticeModule,
    LoadPolicyModule,
    MergeStatementModule,
    ExportLedgerModule,
    VerifyDigestModule,
    SummarizeCheckpointModule,
    AnnotateReceiptModule,
    CollectBatchModule,
    RouterModule.register([
      { path: "dunning-service/sendDunningNotice", module: SendDunningNoticeModule },
      { path: "dunning-service/loadPolicy", module: LoadPolicyModule },
      { path: "dunning-service/mergeStatement", module: MergeStatementModule },
      { path: "dunning-service/exportLedger", module: ExportLedgerModule },
      { path: "dunning-service/verifyDigest", module: VerifyDigestModule },
      { path: "dunning-service/summarizeCheckpoint", module: SummarizeCheckpointModule },
      { path: "dunning-service/annotateReceipt", module: AnnotateReceiptModule },
      { path: "dunning-service/collectBatch", module: CollectBatchModule },
    ]),
  ],
  controllers: [HealthController],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
