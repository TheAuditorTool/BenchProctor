import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { PollTracking } from "./tracking_poll";
import { AuditDigest } from "./audit_digest";
import { NormalizeBundle } from "./normalize_bundle";
import { AnnotateProfile } from "./annotate_profile";
import { ValidateThreshold } from "./validate_threshold";
import { EnrichIndex } from "./enrich_index";
import { SummarizeLabel } from "./summarize_label";
import { RenderReceipt } from "./render_receipt";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [PollTracking] })
class PollTrackingModule {}

@Module({ controllers: [AuditDigest] })
class AuditDigestModule {}

@Module({ controllers: [NormalizeBundle] })
class NormalizeBundleModule {}

@Module({ controllers: [AnnotateProfile] })
class AnnotateProfileModule {}

@Module({ controllers: [ValidateThreshold] })
class ValidateThresholdModule {}

@Module({ controllers: [EnrichIndex] })
class EnrichIndexModule {}

@Module({ controllers: [SummarizeLabel] })
class SummarizeLabelModule {}

@Module({ controllers: [RenderReceipt] })
class RenderReceiptModule {}

@Module({
  imports: [
    PollTrackingModule,
    AuditDigestModule,
    NormalizeBundleModule,
    AnnotateProfileModule,
    ValidateThresholdModule,
    EnrichIndexModule,
    SummarizeLabelModule,
    RenderReceiptModule,
    RouterModule.register([
      { path: "tracking-service/pollTracking", module: PollTrackingModule },
      { path: "tracking-service/auditDigest", module: AuditDigestModule },
      { path: "tracking-service/normalizeBundle", module: NormalizeBundleModule },
      { path: "tracking-service/annotateProfile", module: AnnotateProfileModule },
      { path: "tracking-service/validateThreshold", module: ValidateThresholdModule },
      { path: "tracking-service/enrichIndex", module: EnrichIndexModule },
      { path: "tracking-service/summarizeLabel", module: SummarizeLabelModule },
      { path: "tracking-service/renderReceipt", module: RenderReceiptModule },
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
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
