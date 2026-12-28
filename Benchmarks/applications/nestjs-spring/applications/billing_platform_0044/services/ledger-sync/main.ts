import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { PostLedgerEntry } from "./ledger_post";
import { NormalizeReport } from "./normalize_report";
import { EnrichHeader } from "./enrich_header";
import { EnrichSummary } from "./enrich_summary";
import { RenderSchedule } from "./render_schedule";
import { NormalizeSnapshot } from "./normalize_snapshot";
import { PublishSnapshot } from "./publish_snapshot";
import { SummarizeRecord } from "./summarize_record";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [PostLedgerEntry] })
class PostLedgerEntryModule {}

@Module({ controllers: [NormalizeReport] })
class NormalizeReportModule {}

@Module({ controllers: [EnrichHeader] })
class EnrichHeaderModule {}

@Module({ controllers: [EnrichSummary] })
class EnrichSummaryModule {}

@Module({ controllers: [RenderSchedule] })
class RenderScheduleModule {}

@Module({ controllers: [NormalizeSnapshot] })
class NormalizeSnapshotModule {}

@Module({ controllers: [PublishSnapshot] })
class PublishSnapshotModule {}

@Module({ controllers: [SummarizeRecord] })
class SummarizeRecordModule {}

@Module({
  imports: [
    PostLedgerEntryModule,
    NormalizeReportModule,
    EnrichHeaderModule,
    EnrichSummaryModule,
    RenderScheduleModule,
    NormalizeSnapshotModule,
    PublishSnapshotModule,
    SummarizeRecordModule,
    RouterModule.register([
      { path: "ledger-sync/postLedgerEntry", module: PostLedgerEntryModule },
      { path: "ledger-sync/normalizeReport", module: NormalizeReportModule },
      { path: "ledger-sync/enrichHeader", module: EnrichHeaderModule },
      { path: "ledger-sync/enrichSummary", module: EnrichSummaryModule },
      { path: "ledger-sync/renderSchedule", module: RenderScheduleModule },
      { path: "ledger-sync/normalizeSnapshot", module: NormalizeSnapshotModule },
      { path: "ledger-sync/publishSnapshot", module: PublishSnapshotModule },
      { path: "ledger-sync/summarizeRecord", module: SummarizeRecordModule },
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
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
