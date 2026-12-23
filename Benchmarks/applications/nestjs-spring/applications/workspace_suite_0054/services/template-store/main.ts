import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import express from "express";
import cookieParser from "cookie-parser";

import { ApplyTemplate } from "./template_apply";
import { ArchiveRecord } from "./archive_record";
import { LoadSnapshot } from "./load_snapshot";
import { RenderReport } from "./render_report";
import { ValidateIndex } from "./validate_index";
import { PruneBatch } from "./prune_batch";
import { LoadBundle } from "./load_bundle";
import { ArchiveLedger } from "./archive_ledger";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [ApplyTemplate] })
class ApplyTemplateModule {}

@Module({ controllers: [ArchiveRecord] })
class ArchiveRecordModule {}

@Module({ controllers: [LoadSnapshot] })
class LoadSnapshotModule {}

@Module({ controllers: [RenderReport] })
class RenderReportModule {}

@Module({ controllers: [ValidateIndex] })
class ValidateIndexModule {}

@Module({ controllers: [PruneBatch] })
class PruneBatchModule {}

@Module({ controllers: [LoadBundle] })
class LoadBundleModule {}

@Module({ controllers: [ArchiveLedger] })
class ArchiveLedgerModule {}

@Module({
  imports: [
    ApplyTemplateModule,
    ArchiveRecordModule,
    LoadSnapshotModule,
    RenderReportModule,
    ValidateIndexModule,
    PruneBatchModule,
    LoadBundleModule,
    ArchiveLedgerModule,
    RouterModule.register([
      { path: "template-store/applyTemplate", module: ApplyTemplateModule },
      { path: "template-store/archiveRecord", module: ArchiveRecordModule },
      { path: "template-store/loadSnapshot", module: LoadSnapshotModule },
      { path: "template-store/renderReport", module: RenderReportModule },
      { path: "template-store/validateIndex", module: ValidateIndexModule },
      { path: "template-store/pruneBatch", module: PruneBatchModule },
      { path: "template-store/loadBundle", module: LoadBundleModule },
      { path: "template-store/archiveLedger", module: ArchiveLedgerModule },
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
