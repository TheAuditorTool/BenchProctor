import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import express from "express";
import cookieParser from "cookie-parser";

import { EditDocument } from "./document_edit";
import { VerifyWindow } from "./verify_window";
import { ReconcileLedger } from "./reconcile_ledger";
import { PruneSummary } from "./prune_summary";
import { BuildManifest } from "./build_manifest";
import { CollectRecord } from "./collect_record";
import { NormalizeReport } from "./normalize_report";
import { NormalizeLedger } from "./normalize_ledger";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [EditDocument] })
class EditDocumentModule {}

@Module({ controllers: [VerifyWindow] })
class VerifyWindowModule {}

@Module({ controllers: [ReconcileLedger] })
class ReconcileLedgerModule {}

@Module({ controllers: [PruneSummary] })
class PruneSummaryModule {}

@Module({ controllers: [BuildManifest] })
class BuildManifestModule {}

@Module({ controllers: [CollectRecord] })
class CollectRecordModule {}

@Module({ controllers: [NormalizeReport] })
class NormalizeReportModule {}

@Module({ controllers: [NormalizeLedger] })
class NormalizeLedgerModule {}

@Module({
  imports: [
    EditDocumentModule,
    VerifyWindowModule,
    ReconcileLedgerModule,
    PruneSummaryModule,
    BuildManifestModule,
    CollectRecordModule,
    NormalizeReportModule,
    NormalizeLedgerModule,
    RouterModule.register([
      { path: "document-collab/editDocument", module: EditDocumentModule },
      { path: "document-collab/verifyWindow", module: VerifyWindowModule },
      { path: "document-collab/reconcileLedger", module: ReconcileLedgerModule },
      { path: "document-collab/pruneSummary", module: PruneSummaryModule },
      { path: "document-collab/buildManifest", module: BuildManifestModule },
      { path: "document-collab/collectRecord", module: CollectRecordModule },
      { path: "document-collab/normalizeReport", module: NormalizeReportModule },
      { path: "document-collab/normalizeLedger", module: NormalizeLedgerModule },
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
