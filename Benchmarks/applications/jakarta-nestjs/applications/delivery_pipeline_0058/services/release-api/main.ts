import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { CutRelease } from "./release_cut";
import { FetchBatch } from "./fetch_batch";
import { CollectBatch } from "./collect_batch";
import { ResolveSummary } from "./resolve_summary";
import { ArchiveDigest } from "./archive_digest";
import { ResolveBatch } from "./resolve_batch";
import { VerifyReport } from "./verify_report";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [CutRelease] })
class CutReleaseModule {}

@Module({ controllers: [FetchBatch] })
class FetchBatchModule {}

@Module({ controllers: [CollectBatch] })
class CollectBatchModule {}

@Module({ controllers: [ResolveSummary] })
class ResolveSummaryModule {}

@Module({ controllers: [ArchiveDigest] })
class ArchiveDigestModule {}

@Module({ controllers: [ResolveBatch] })
class ResolveBatchModule {}

@Module({ controllers: [VerifyReport] })
class VerifyReportModule {}

@Module({
  imports: [
    CutReleaseModule,
    FetchBatchModule,
    CollectBatchModule,
    ResolveSummaryModule,
    ArchiveDigestModule,
    ResolveBatchModule,
    VerifyReportModule,
    RouterModule.register([
      { path: "release-api/cutRelease", module: CutReleaseModule },
      { path: "release-api/fetchBatch", module: FetchBatchModule },
      { path: "release-api/collectBatch", module: CollectBatchModule },
      { path: "release-api/resolveSummary", module: ResolveSummaryModule },
      { path: "release-api/archiveDigest", module: ArchiveDigestModule },
      { path: "release-api/resolveBatch", module: ResolveBatchModule },
      { path: "release-api/verifyReport", module: VerifyReportModule },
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
