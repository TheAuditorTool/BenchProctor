import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { ComposeTemplate } from "./template_compose";
import { CompactCheckpoint } from "./compact_checkpoint";
import { NormalizePolicy } from "./normalize_policy";
import { ResolveConfig } from "./resolve_config";
import { PruneDigest } from "./prune_digest";
import { ReconcileManifest } from "./reconcile_manifest";
import { PublishSubscription } from "./publish_subscription";
import { LoadConfig } from "./load_config";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [ComposeTemplate] })
class ComposeTemplateModule {}

@Module({ controllers: [CompactCheckpoint] })
class CompactCheckpointModule {}

@Module({ controllers: [NormalizePolicy] })
class NormalizePolicyModule {}

@Module({ controllers: [ResolveConfig] })
class ResolveConfigModule {}

@Module({ controllers: [PruneDigest] })
class PruneDigestModule {}

@Module({ controllers: [ReconcileManifest] })
class ReconcileManifestModule {}

@Module({ controllers: [PublishSubscription] })
class PublishSubscriptionModule {}

@Module({ controllers: [LoadConfig] })
class LoadConfigModule {}

@Module({
  imports: [
    ComposeTemplateModule,
    CompactCheckpointModule,
    NormalizePolicyModule,
    ResolveConfigModule,
    PruneDigestModule,
    ReconcileManifestModule,
    PublishSubscriptionModule,
    LoadConfigModule,
    RouterModule.register([
      { path: "template-service/composeTemplate", module: ComposeTemplateModule },
      { path: "template-service/compactCheckpoint", module: CompactCheckpointModule },
      { path: "template-service/normalizePolicy", module: NormalizePolicyModule },
      { path: "template-service/resolveConfig", module: ResolveConfigModule },
      { path: "template-service/pruneDigest", module: PruneDigestModule },
      { path: "template-service/reconcileManifest", module: ReconcileManifestModule },
      { path: "template-service/publishSubscription", module: PublishSubscriptionModule },
      { path: "template-service/loadConfig", module: LoadConfigModule },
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
