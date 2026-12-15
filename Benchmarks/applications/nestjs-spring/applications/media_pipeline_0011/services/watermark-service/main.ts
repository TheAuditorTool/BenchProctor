import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { ApplyWatermark } from "./watermark_apply";
import { BuildProfile } from "./build_profile";
import { RenderAsset } from "./render_asset";
import { AnnotateCheckpoint } from "./annotate_checkpoint";
import { SummarizeSnapshot } from "./summarize_snapshot";
import { PublishSnapshot } from "./publish_snapshot";
import { AnnotateRecord } from "./annotate_record";
import { ArchivePolicy } from "./archive_policy";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [ApplyWatermark] })
class ApplyWatermarkModule {}

@Module({ controllers: [BuildProfile] })
class BuildProfileModule {}

@Module({ controllers: [RenderAsset] })
class RenderAssetModule {}

@Module({ controllers: [AnnotateCheckpoint] })
class AnnotateCheckpointModule {}

@Module({ controllers: [SummarizeSnapshot] })
class SummarizeSnapshotModule {}

@Module({ controllers: [PublishSnapshot] })
class PublishSnapshotModule {}

@Module({ controllers: [AnnotateRecord] })
class AnnotateRecordModule {}

@Module({ controllers: [ArchivePolicy] })
class ArchivePolicyModule {}

@Module({
  imports: [
    ApplyWatermarkModule,
    BuildProfileModule,
    RenderAssetModule,
    AnnotateCheckpointModule,
    SummarizeSnapshotModule,
    PublishSnapshotModule,
    AnnotateRecordModule,
    ArchivePolicyModule,
    RouterModule.register([
      { path: "watermark-service/applyWatermark", module: ApplyWatermarkModule },
      { path: "watermark-service/buildProfile", module: BuildProfileModule },
      { path: "watermark-service/renderAsset", module: RenderAssetModule },
      { path: "watermark-service/annotateCheckpoint", module: AnnotateCheckpointModule },
      { path: "watermark-service/summarizeSnapshot", module: SummarizeSnapshotModule },
      { path: "watermark-service/publishSnapshot", module: PublishSnapshotModule },
      { path: "watermark-service/annotateRecord", module: AnnotateRecordModule },
      { path: "watermark-service/archivePolicy", module: ArchivePolicyModule },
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
