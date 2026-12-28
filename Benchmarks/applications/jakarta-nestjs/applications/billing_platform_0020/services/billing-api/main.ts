import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import express from "express";
import multer from "multer";
import cookieParser from "cookie-parser";

import { SubmitInvoice } from "./invoice_intake";
import { FormatRecord } from "./format_record";
import { ValidateReport } from "./validate_report";
import { NormalizeReceipt } from "./normalize_receipt";
import { ArchiveSchedule } from "./archive_schedule";
import { VerifyReceipt } from "./verify_receipt";
import { PruneProfile } from "./prune_profile";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [SubmitInvoice] })
class SubmitInvoiceModule {}

@Module({ controllers: [FormatRecord] })
class FormatRecordModule {}

@Module({ controllers: [ValidateReport] })
class ValidateReportModule {}

@Module({ controllers: [NormalizeReceipt] })
class NormalizeReceiptModule {}

@Module({ controllers: [ArchiveSchedule] })
class ArchiveScheduleModule {}

@Module({ controllers: [VerifyReceipt] })
class VerifyReceiptModule {}

@Module({ controllers: [PruneProfile] })
class PruneProfileModule {}

@Module({
  imports: [
    SubmitInvoiceModule,
    FormatRecordModule,
    ValidateReportModule,
    NormalizeReceiptModule,
    ArchiveScheduleModule,
    VerifyReceiptModule,
    PruneProfileModule,
    RouterModule.register([
      { path: "billing-api/submitInvoice", module: SubmitInvoiceModule },
      { path: "billing-api/formatRecord", module: FormatRecordModule },
      { path: "billing-api/validateReport", module: ValidateReportModule },
      { path: "billing-api/normalizeReceipt", module: NormalizeReceiptModule },
      { path: "billing-api/archiveSchedule", module: ArchiveScheduleModule },
      { path: "billing-api/verifyReceipt", module: VerifyReceiptModule },
      { path: "billing-api/pruneProfile", module: PruneProfileModule },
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
  app.use(multer().any());
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
