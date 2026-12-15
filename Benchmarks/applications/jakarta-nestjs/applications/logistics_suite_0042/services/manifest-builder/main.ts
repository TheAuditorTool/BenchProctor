import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import session from "express-session";
import express from "express";
import cookieParser from "cookie-parser";

import { BuildManifest } from "./manifest_build";
import { CollectCheckpoint } from "./collect_checkpoint";
import { PruneManifest } from "./prune_manifest";
import { FetchThreshold } from "./fetch_threshold";
import { PublishDigest } from "./publish_digest";
import { VerifyLabel } from "./verify_label";
import { CompactRecord } from "./compact_record";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [BuildManifest] })
class BuildManifestModule {}

@Module({ controllers: [CollectCheckpoint] })
class CollectCheckpointModule {}

@Module({ controllers: [PruneManifest] })
class PruneManifestModule {}

@Module({ controllers: [FetchThreshold] })
class FetchThresholdModule {}

@Module({ controllers: [PublishDigest] })
class PublishDigestModule {}

@Module({ controllers: [VerifyLabel] })
class VerifyLabelModule {}

@Module({ controllers: [CompactRecord] })
class CompactRecordModule {}

@Module({
  imports: [
    BuildManifestModule,
    CollectCheckpointModule,
    PruneManifestModule,
    FetchThresholdModule,
    PublishDigestModule,
    VerifyLabelModule,
    CompactRecordModule,
    RouterModule.register([
      { path: "manifest-builder/buildManifest", module: BuildManifestModule },
      { path: "manifest-builder/collectCheckpoint", module: CollectCheckpointModule },
      { path: "manifest-builder/pruneManifest", module: PruneManifestModule },
      { path: "manifest-builder/fetchThreshold", module: FetchThresholdModule },
      { path: "manifest-builder/publishDigest", module: PublishDigestModule },
      { path: "manifest-builder/verifyLabel", module: VerifyLabelModule },
      { path: "manifest-builder/compactRecord", module: CompactRecordModule },
    ]),
  ],
  controllers: [HealthController],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
