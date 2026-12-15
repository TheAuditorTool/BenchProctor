import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { UploadAsset } from "./asset_upload";
import { ValidateThreshold } from "./validate_threshold";
import { CollectBundle } from "./collect_bundle";
import { ResolveBatch } from "./resolve_batch";
import { BuildAsset } from "./build_asset";
import { ArchiveRendition } from "./archive_rendition";
import { ArchiveBundle } from "./archive_bundle";
import { LoadBatch } from "./load_batch";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [UploadAsset] })
class UploadAssetModule {}

@Module({ controllers: [ValidateThreshold] })
class ValidateThresholdModule {}

@Module({ controllers: [CollectBundle] })
class CollectBundleModule {}

@Module({ controllers: [ResolveBatch] })
class ResolveBatchModule {}

@Module({ controllers: [BuildAsset] })
class BuildAssetModule {}

@Module({ controllers: [ArchiveRendition] })
class ArchiveRenditionModule {}

@Module({ controllers: [ArchiveBundle] })
class ArchiveBundleModule {}

@Module({ controllers: [LoadBatch] })
class LoadBatchModule {}

@Module({
  imports: [
    UploadAssetModule,
    ValidateThresholdModule,
    CollectBundleModule,
    ResolveBatchModule,
    BuildAssetModule,
    ArchiveRenditionModule,
    ArchiveBundleModule,
    LoadBatchModule,
    RouterModule.register([
      { path: "upload-gateway/uploadAsset", module: UploadAssetModule },
      { path: "upload-gateway/validateThreshold", module: ValidateThresholdModule },
      { path: "upload-gateway/collectBundle", module: CollectBundleModule },
      { path: "upload-gateway/resolveBatch", module: ResolveBatchModule },
      { path: "upload-gateway/buildAsset", module: BuildAssetModule },
      { path: "upload-gateway/archiveRendition", module: ArchiveRenditionModule },
      { path: "upload-gateway/archiveBundle", module: ArchiveBundleModule },
      { path: "upload-gateway/loadBatch", module: LoadBatchModule },
    ]),
  ],
  controllers: [HealthController],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
