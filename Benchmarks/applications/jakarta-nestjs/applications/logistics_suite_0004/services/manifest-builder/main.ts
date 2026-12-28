import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { BuildManifest } from "./manifest_build";
import { CollectBatch } from "./collect_batch";
import { CollectSchedule } from "./collect_schedule";
import { SummarizeProfile } from "./summarize_profile";
import { ArchiveCheckpoint } from "./archive_checkpoint";
import { ArchiveManifest } from "./archive_manifest";
import { PruneSchedule } from "./prune_schedule";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [BuildManifest] })
class BuildManifestModule {}

@Module({ controllers: [CollectBatch] })
class CollectBatchModule {}

@Module({ controllers: [CollectSchedule] })
class CollectScheduleModule {}

@Module({ controllers: [SummarizeProfile] })
class SummarizeProfileModule {}

@Module({ controllers: [ArchiveCheckpoint] })
class ArchiveCheckpointModule {}

@Module({ controllers: [ArchiveManifest] })
class ArchiveManifestModule {}

@Module({ controllers: [PruneSchedule] })
class PruneScheduleModule {}

@Module({
  imports: [
    BuildManifestModule,
    CollectBatchModule,
    CollectScheduleModule,
    SummarizeProfileModule,
    ArchiveCheckpointModule,
    ArchiveManifestModule,
    PruneScheduleModule,
    RouterModule.register([
      { path: "manifest-builder/buildManifest", module: BuildManifestModule },
      { path: "manifest-builder/collectBatch", module: CollectBatchModule },
      { path: "manifest-builder/collectSchedule", module: CollectScheduleModule },
      { path: "manifest-builder/summarizeProfile", module: SummarizeProfileModule },
      { path: "manifest-builder/archiveCheckpoint", module: ArchiveCheckpointModule },
      { path: "manifest-builder/archiveManifest", module: ArchiveManifestModule },
      { path: "manifest-builder/pruneSchedule", module: PruneScheduleModule },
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
