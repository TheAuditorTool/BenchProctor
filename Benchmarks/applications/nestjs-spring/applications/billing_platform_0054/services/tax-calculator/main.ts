import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { ComputeTax } from "./tax_rate";
import { ArchiveBatch } from "./archive_batch";
import { AuditBatch } from "./audit_batch";
import { ArchiveConfig } from "./archive_config";
import { FormatRecord } from "./format_record";
import { NormalizeRoster } from "./normalize_roster";
import { CollectPolicy } from "./collect_policy";
import { AuditPolicy } from "./audit_policy";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [ComputeTax] })
class ComputeTaxModule {}

@Module({ controllers: [ArchiveBatch] })
class ArchiveBatchModule {}

@Module({ controllers: [AuditBatch] })
class AuditBatchModule {}

@Module({ controllers: [ArchiveConfig] })
class ArchiveConfigModule {}

@Module({ controllers: [FormatRecord] })
class FormatRecordModule {}

@Module({ controllers: [NormalizeRoster] })
class NormalizeRosterModule {}

@Module({ controllers: [CollectPolicy] })
class CollectPolicyModule {}

@Module({ controllers: [AuditPolicy] })
class AuditPolicyModule {}

@Module({
  imports: [
    ComputeTaxModule,
    ArchiveBatchModule,
    AuditBatchModule,
    ArchiveConfigModule,
    FormatRecordModule,
    NormalizeRosterModule,
    CollectPolicyModule,
    AuditPolicyModule,
    RouterModule.register([
      { path: "tax-calculator/computeTax", module: ComputeTaxModule },
      { path: "tax-calculator/archiveBatch", module: ArchiveBatchModule },
      { path: "tax-calculator/auditBatch", module: AuditBatchModule },
      { path: "tax-calculator/archiveConfig", module: ArchiveConfigModule },
      { path: "tax-calculator/formatRecord", module: FormatRecordModule },
      { path: "tax-calculator/normalizeRoster", module: NormalizeRosterModule },
      { path: "tax-calculator/collectPolicy", module: CollectPolicyModule },
      { path: "tax-calculator/auditPolicy", module: AuditPolicyModule },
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
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
