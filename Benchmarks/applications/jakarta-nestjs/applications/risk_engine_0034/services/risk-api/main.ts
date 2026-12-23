import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { ScoreRisk } from "./risk_score";
import { PruneDigest } from "./prune_digest";
import { SummarizeBatch } from "./summarize_batch";
import { NormalizeLedger } from "./normalize_ledger";
import { EnrichScreening } from "./enrich_screening";
import { NormalizeBatch } from "./normalize_batch";
import { SummarizeSnapshot } from "./summarize_snapshot";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [ScoreRisk] })
class ScoreRiskModule {}

@Module({ controllers: [PruneDigest] })
class PruneDigestModule {}

@Module({ controllers: [SummarizeBatch] })
class SummarizeBatchModule {}

@Module({ controllers: [NormalizeLedger] })
class NormalizeLedgerModule {}

@Module({ controllers: [EnrichScreening] })
class EnrichScreeningModule {}

@Module({ controllers: [NormalizeBatch] })
class NormalizeBatchModule {}

@Module({ controllers: [SummarizeSnapshot] })
class SummarizeSnapshotModule {}

@Module({
  imports: [
    ScoreRiskModule,
    PruneDigestModule,
    SummarizeBatchModule,
    NormalizeLedgerModule,
    EnrichScreeningModule,
    NormalizeBatchModule,
    SummarizeSnapshotModule,
    RouterModule.register([
      { path: "risk-api/scoreRisk", module: ScoreRiskModule },
      { path: "risk-api/pruneDigest", module: PruneDigestModule },
      { path: "risk-api/summarizeBatch", module: SummarizeBatchModule },
      { path: "risk-api/normalizeLedger", module: NormalizeLedgerModule },
      { path: "risk-api/enrichScreening", module: EnrichScreeningModule },
      { path: "risk-api/normalizeBatch", module: NormalizeBatchModule },
      { path: "risk-api/summarizeSnapshot", module: SummarizeSnapshotModule },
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
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
