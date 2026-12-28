import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import express from "express";
import cookieParser from "cookie-parser";

import { EditDocument } from "./document_edit";
import { AnnotateHeader } from "./annotate_header";
import { ExportRoster } from "./export_roster";
import { MergePolicy } from "./merge_policy";
import { FetchThreshold } from "./fetch_threshold";
import { FormatDigest } from "./format_digest";
import { NormalizeLedger } from "./normalize_ledger";
import { ArchiveLedger } from "./archive_ledger";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [EditDocument] })
class EditDocumentModule {}

@Module({ controllers: [AnnotateHeader] })
class AnnotateHeaderModule {}

@Module({ controllers: [ExportRoster] })
class ExportRosterModule {}

@Module({ controllers: [MergePolicy] })
class MergePolicyModule {}

@Module({ controllers: [FetchThreshold] })
class FetchThresholdModule {}

@Module({ controllers: [FormatDigest] })
class FormatDigestModule {}

@Module({ controllers: [NormalizeLedger] })
class NormalizeLedgerModule {}

@Module({ controllers: [ArchiveLedger] })
class ArchiveLedgerModule {}

@Module({
  imports: [
    EditDocumentModule,
    AnnotateHeaderModule,
    ExportRosterModule,
    MergePolicyModule,
    FetchThresholdModule,
    FormatDigestModule,
    NormalizeLedgerModule,
    ArchiveLedgerModule,
    RouterModule.register([
      { path: "document-collab/editDocument", module: EditDocumentModule },
      { path: "document-collab/annotateHeader", module: AnnotateHeaderModule },
      { path: "document-collab/exportRoster", module: ExportRosterModule },
      { path: "document-collab/mergePolicy", module: MergePolicyModule },
      { path: "document-collab/fetchThreshold", module: FetchThresholdModule },
      { path: "document-collab/formatDigest", module: FormatDigestModule },
      { path: "document-collab/normalizeLedger", module: NormalizeLedgerModule },
      { path: "document-collab/archiveLedger", module: ArchiveLedgerModule },
    ]),
  ],
  controllers: [HealthController],
})
class AppModule {}

const limiter = rateLimit({ windowMs: 60000, limit: 3000, standardHeaders: "draft-8", legacyHeaders: false });
const sameSite = (req: Request, res: Response, next: NextFunction): void => {
  const foreign = req.get("Sec-Fetch-Site") === "cross-site";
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
