import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import express from "express";
import cookieParser from "cookie-parser";

import { SendDunningNotice } from "./dunning_notice";
import { PublishDunning } from "./publish_dunning";
import { ExportLedger } from "./export_ledger";
import { MergeBatch } from "./merge_batch";
import { EnrichHeader } from "./enrich_header";
import { FormatRecord } from "./format_record";
import { AuditRecord } from "./audit_record";
import { SummarizeRecord } from "./summarize_record";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [SendDunningNotice] })
class SendDunningNoticeModule {}

@Module({ controllers: [PublishDunning] })
class PublishDunningModule {}

@Module({ controllers: [ExportLedger] })
class ExportLedgerModule {}

@Module({ controllers: [MergeBatch] })
class MergeBatchModule {}

@Module({ controllers: [EnrichHeader] })
class EnrichHeaderModule {}

@Module({ controllers: [FormatRecord] })
class FormatRecordModule {}

@Module({ controllers: [AuditRecord] })
class AuditRecordModule {}

@Module({ controllers: [SummarizeRecord] })
class SummarizeRecordModule {}

@Module({
  imports: [
    SendDunningNoticeModule,
    PublishDunningModule,
    ExportLedgerModule,
    MergeBatchModule,
    EnrichHeaderModule,
    FormatRecordModule,
    AuditRecordModule,
    SummarizeRecordModule,
    RouterModule.register([
      { path: "dunning-service/sendDunningNotice", module: SendDunningNoticeModule },
      { path: "dunning-service/publishDunning", module: PublishDunningModule },
      { path: "dunning-service/exportLedger", module: ExportLedgerModule },
      { path: "dunning-service/mergeBatch", module: MergeBatchModule },
      { path: "dunning-service/enrichHeader", module: EnrichHeaderModule },
      { path: "dunning-service/formatRecord", module: FormatRecordModule },
      { path: "dunning-service/auditRecord", module: AuditRecordModule },
      { path: "dunning-service/summarizeRecord", module: SummarizeRecordModule },
    ]),
  ],
  controllers: [HealthController],
})
class AppModule {}

const limiter = rateLimit({ windowMs: 60000, limit: 3000, standardHeaders: "draft-8", legacyHeaders: false });
const sameSite = (req: Request, res: Response, next: NextFunction): void => {
  const site = req.get("Sec-Fetch-Site");
  const origin = req.get("Origin");
  const host = req.get("Host");
  const foreign = site ? site === "cross-site" : Boolean(origin) && origin !== `https://${host}` && origin !== `http://${host}`;
  if (foreign && req.method !== "GET" && req.method !== "HEAD") {
    res.status(403).json({ error: "cross-site request refused" });
    return;
  }
  next();
};

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(limiter);
  app.use(sameSite);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
