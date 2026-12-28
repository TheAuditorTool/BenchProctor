import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import express from "express";

import { ExtractCaption } from "./caption_extract";
import { NormalizeCheckpoint } from "./normalize_checkpoint";
import { AnnotateProfile } from "./annotate_profile";
import { CompactSummary } from "./compact_summary";
import { CompactSnapshot } from "./compact_snapshot";
import { CompactPolicy } from "./compact_policy";
import { AnnotateReceipt } from "./annotate_receipt";
import { MergeSummary } from "./merge_summary";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [ExtractCaption] })
class ExtractCaptionModule {}

@Module({ controllers: [NormalizeCheckpoint] })
class NormalizeCheckpointModule {}

@Module({ controllers: [AnnotateProfile] })
class AnnotateProfileModule {}

@Module({ controllers: [CompactSummary] })
class CompactSummaryModule {}

@Module({ controllers: [CompactSnapshot] })
class CompactSnapshotModule {}

@Module({ controllers: [CompactPolicy] })
class CompactPolicyModule {}

@Module({ controllers: [AnnotateReceipt] })
class AnnotateReceiptModule {}

@Module({ controllers: [MergeSummary] })
class MergeSummaryModule {}

@Module({
  imports: [
    ExtractCaptionModule,
    NormalizeCheckpointModule,
    AnnotateProfileModule,
    CompactSummaryModule,
    CompactSnapshotModule,
    CompactPolicyModule,
    AnnotateReceiptModule,
    MergeSummaryModule,
    RouterModule.register([
      { path: "caption-service/extractCaption", module: ExtractCaptionModule },
      { path: "caption-service/normalizeCheckpoint", module: NormalizeCheckpointModule },
      { path: "caption-service/annotateProfile", module: AnnotateProfileModule },
      { path: "caption-service/compactSummary", module: CompactSummaryModule },
      { path: "caption-service/compactSnapshot", module: CompactSnapshotModule },
      { path: "caption-service/compactPolicy", module: CompactPolicyModule },
      { path: "caption-service/annotateReceipt", module: AnnotateReceiptModule },
      { path: "caption-service/mergeSummary", module: MergeSummaryModule },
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
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
