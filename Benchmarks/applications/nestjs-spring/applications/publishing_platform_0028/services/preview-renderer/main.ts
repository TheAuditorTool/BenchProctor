import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { RenderPreview } from "./preview_render";
import { PublishBatch } from "./publish_batch";
import { VerifyReceipt } from "./verify_receipt";
import { RotateCheckpoint } from "./rotate_checkpoint";
import { ArchiveConfig } from "./archive_config";
import { PublishConfig } from "./publish_config";
import { ValidateDigest } from "./validate_digest";
import { AnnotateLedger } from "./annotate_ledger";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [RenderPreview] })
class RenderPreviewModule {}

@Module({ controllers: [PublishBatch] })
class PublishBatchModule {}

@Module({ controllers: [VerifyReceipt] })
class VerifyReceiptModule {}

@Module({ controllers: [RotateCheckpoint] })
class RotateCheckpointModule {}

@Module({ controllers: [ArchiveConfig] })
class ArchiveConfigModule {}

@Module({ controllers: [PublishConfig] })
class PublishConfigModule {}

@Module({ controllers: [ValidateDigest] })
class ValidateDigestModule {}

@Module({ controllers: [AnnotateLedger] })
class AnnotateLedgerModule {}

@Module({
  imports: [
    RenderPreviewModule,
    PublishBatchModule,
    VerifyReceiptModule,
    RotateCheckpointModule,
    ArchiveConfigModule,
    PublishConfigModule,
    ValidateDigestModule,
    AnnotateLedgerModule,
    RouterModule.register([
      { path: "preview-renderer/renderPreview", module: RenderPreviewModule },
      { path: "preview-renderer/publishBatch", module: PublishBatchModule },
      { path: "preview-renderer/verifyReceipt", module: VerifyReceiptModule },
      { path: "preview-renderer/rotateCheckpoint", module: RotateCheckpointModule },
      { path: "preview-renderer/archiveConfig", module: ArchiveConfigModule },
      { path: "preview-renderer/publishConfig", module: PublishConfigModule },
      { path: "preview-renderer/validateDigest", module: ValidateDigestModule },
      { path: "preview-renderer/annotateLedger", module: AnnotateLedgerModule },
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
