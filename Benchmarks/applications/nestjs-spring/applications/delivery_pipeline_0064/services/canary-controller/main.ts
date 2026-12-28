import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { PromoteCanary } from "./canary_promote";
import { CompactSummary } from "./compact_summary";
import { PublishCheckpoint } from "./publish_checkpoint";
import { RenderApproval } from "./render_approval";
import { LoadWindow } from "./load_window";
import { NormalizeRecord } from "./normalize_record";
import { AnnotateBatch } from "./annotate_batch";
import { PublishManifest } from "./publish_manifest";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [PromoteCanary] })
class PromoteCanaryModule {}

@Module({ controllers: [CompactSummary] })
class CompactSummaryModule {}

@Module({ controllers: [PublishCheckpoint] })
class PublishCheckpointModule {}

@Module({ controllers: [RenderApproval] })
class RenderApprovalModule {}

@Module({ controllers: [LoadWindow] })
class LoadWindowModule {}

@Module({ controllers: [NormalizeRecord] })
class NormalizeRecordModule {}

@Module({ controllers: [AnnotateBatch] })
class AnnotateBatchModule {}

@Module({ controllers: [PublishManifest] })
class PublishManifestModule {}

@Module({
  imports: [
    PromoteCanaryModule,
    CompactSummaryModule,
    PublishCheckpointModule,
    RenderApprovalModule,
    LoadWindowModule,
    NormalizeRecordModule,
    AnnotateBatchModule,
    PublishManifestModule,
    RouterModule.register([
      { path: "canary-controller/promoteCanary", module: PromoteCanaryModule },
      { path: "canary-controller/compactSummary", module: CompactSummaryModule },
      { path: "canary-controller/publishCheckpoint", module: PublishCheckpointModule },
      { path: "canary-controller/renderApproval", module: RenderApprovalModule },
      { path: "canary-controller/loadWindow", module: LoadWindowModule },
      { path: "canary-controller/normalizeRecord", module: NormalizeRecordModule },
      { path: "canary-controller/annotateBatch", module: AnnotateBatchModule },
      { path: "canary-controller/publishManifest", module: PublishManifestModule },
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
