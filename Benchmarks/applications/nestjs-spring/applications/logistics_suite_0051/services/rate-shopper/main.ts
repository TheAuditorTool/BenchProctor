import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { ShopRate } from "./rate_shop";
import { LoadSnapshot } from "./load_snapshot";
import { ReconcileProfile } from "./reconcile_profile";
import { SummarizeDigest } from "./summarize_digest";
import { ResolveRoster } from "./resolve_roster";
import { ArchiveManifest } from "./archive_manifest";
import { EnrichWindow } from "./enrich_window";
import { AnnotateIndex } from "./annotate_index";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [ShopRate] })
class ShopRateModule {}

@Module({ controllers: [LoadSnapshot] })
class LoadSnapshotModule {}

@Module({ controllers: [ReconcileProfile] })
class ReconcileProfileModule {}

@Module({ controllers: [SummarizeDigest] })
class SummarizeDigestModule {}

@Module({ controllers: [ResolveRoster] })
class ResolveRosterModule {}

@Module({ controllers: [ArchiveManifest] })
class ArchiveManifestModule {}

@Module({ controllers: [EnrichWindow] })
class EnrichWindowModule {}

@Module({ controllers: [AnnotateIndex] })
class AnnotateIndexModule {}

@Module({
  imports: [
    ShopRateModule,
    LoadSnapshotModule,
    ReconcileProfileModule,
    SummarizeDigestModule,
    ResolveRosterModule,
    ArchiveManifestModule,
    EnrichWindowModule,
    AnnotateIndexModule,
    RouterModule.register([
      { path: "rate-shopper/shopRate", module: ShopRateModule },
      { path: "rate-shopper/loadSnapshot", module: LoadSnapshotModule },
      { path: "rate-shopper/reconcileProfile", module: ReconcileProfileModule },
      { path: "rate-shopper/summarizeDigest", module: SummarizeDigestModule },
      { path: "rate-shopper/resolveRoster", module: ResolveRosterModule },
      { path: "rate-shopper/archiveManifest", module: ArchiveManifestModule },
      { path: "rate-shopper/enrichWindow", module: EnrichWindowModule },
      { path: "rate-shopper/annotateIndex", module: AnnotateIndexModule },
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
