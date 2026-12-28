import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import express from "express";
import multer from "multer";

import { RecordDecision } from "./decision_record";
import { BuildWindow } from "./build_window";
import { CompactWindow } from "./compact_window";
import { PublishLedger } from "./publish_ledger";
import { RenderThreshold } from "./render_threshold";
import { ReconcileCheckpoint } from "./reconcile_checkpoint";
import { FormatCheckpoint } from "./format_checkpoint";
import { ValidateBatch } from "./validate_batch";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [RecordDecision] })
class RecordDecisionModule {}

@Module({ controllers: [BuildWindow] })
class BuildWindowModule {}

@Module({ controllers: [CompactWindow] })
class CompactWindowModule {}

@Module({ controllers: [PublishLedger] })
class PublishLedgerModule {}

@Module({ controllers: [RenderThreshold] })
class RenderThresholdModule {}

@Module({ controllers: [ReconcileCheckpoint] })
class ReconcileCheckpointModule {}

@Module({ controllers: [FormatCheckpoint] })
class FormatCheckpointModule {}

@Module({ controllers: [ValidateBatch] })
class ValidateBatchModule {}

@Module({
  imports: [
    RecordDecisionModule,
    BuildWindowModule,
    CompactWindowModule,
    PublishLedgerModule,
    RenderThresholdModule,
    ReconcileCheckpointModule,
    FormatCheckpointModule,
    ValidateBatchModule,
    RouterModule.register([
      { path: "decision-log/recordDecision", module: RecordDecisionModule },
      { path: "decision-log/buildWindow", module: BuildWindowModule },
      { path: "decision-log/compactWindow", module: CompactWindowModule },
      { path: "decision-log/publishLedger", module: PublishLedgerModule },
      { path: "decision-log/renderThreshold", module: RenderThresholdModule },
      { path: "decision-log/reconcileCheckpoint", module: ReconcileCheckpointModule },
      { path: "decision-log/formatCheckpoint", module: FormatCheckpointModule },
      { path: "decision-log/validateBatch", module: ValidateBatchModule },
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
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
