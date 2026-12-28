import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import express from "express";

import { ReviewEditorial } from "./editorial_review";
import { RenderSchedule } from "./render_schedule";
import { EnrichBundle } from "./enrich_bundle";
import { ResolveHeader } from "./resolve_header";
import { MergeLedger } from "./merge_ledger";
import { VerifySnapshot } from "./verify_snapshot";
import { ArchiveSchedule } from "./archive_schedule";
import { AnnotateManifest } from "./annotate_manifest";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [ReviewEditorial] })
class ReviewEditorialModule {}

@Module({ controllers: [RenderSchedule] })
class RenderScheduleModule {}

@Module({ controllers: [EnrichBundle] })
class EnrichBundleModule {}

@Module({ controllers: [ResolveHeader] })
class ResolveHeaderModule {}

@Module({ controllers: [MergeLedger] })
class MergeLedgerModule {}

@Module({ controllers: [VerifySnapshot] })
class VerifySnapshotModule {}

@Module({ controllers: [ArchiveSchedule] })
class ArchiveScheduleModule {}

@Module({ controllers: [AnnotateManifest] })
class AnnotateManifestModule {}

@Module({
  imports: [
    ReviewEditorialModule,
    RenderScheduleModule,
    EnrichBundleModule,
    ResolveHeaderModule,
    MergeLedgerModule,
    VerifySnapshotModule,
    ArchiveScheduleModule,
    AnnotateManifestModule,
    RouterModule.register([
      { path: "editorial-workflow/reviewEditorial", module: ReviewEditorialModule },
      { path: "editorial-workflow/renderSchedule", module: RenderScheduleModule },
      { path: "editorial-workflow/enrichBundle", module: EnrichBundleModule },
      { path: "editorial-workflow/resolveHeader", module: ResolveHeaderModule },
      { path: "editorial-workflow/mergeLedger", module: MergeLedgerModule },
      { path: "editorial-workflow/verifySnapshot", module: VerifySnapshotModule },
      { path: "editorial-workflow/archiveSchedule", module: ArchiveScheduleModule },
      { path: "editorial-workflow/annotateManifest", module: AnnotateManifestModule },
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
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
