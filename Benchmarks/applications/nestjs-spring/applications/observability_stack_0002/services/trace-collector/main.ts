import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { CollectTrace } from "./trace_collect";
import { MergeManifest } from "./merge_manifest";
import { FormatRecord } from "./format_record";
import { CollectAlert } from "./collect_alert";
import { PublishWindow } from "./publish_window";
import { PruneDigest } from "./prune_digest";
import { PublishSummary } from "./publish_summary";
import { ReconcileCheckpoint } from "./reconcile_checkpoint";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [CollectTrace] })
class CollectTraceModule {}

@Module({ controllers: [MergeManifest] })
class MergeManifestModule {}

@Module({ controllers: [FormatRecord] })
class FormatRecordModule {}

@Module({ controllers: [CollectAlert] })
class CollectAlertModule {}

@Module({ controllers: [PublishWindow] })
class PublishWindowModule {}

@Module({ controllers: [PruneDigest] })
class PruneDigestModule {}

@Module({ controllers: [PublishSummary] })
class PublishSummaryModule {}

@Module({ controllers: [ReconcileCheckpoint] })
class ReconcileCheckpointModule {}

@Module({
  imports: [
    CollectTraceModule,
    MergeManifestModule,
    FormatRecordModule,
    CollectAlertModule,
    PublishWindowModule,
    PruneDigestModule,
    PublishSummaryModule,
    ReconcileCheckpointModule,
    RouterModule.register([
      { path: "trace-collector/collectTrace", module: CollectTraceModule },
      { path: "trace-collector/mergeManifest", module: MergeManifestModule },
      { path: "trace-collector/formatRecord", module: FormatRecordModule },
      { path: "trace-collector/collectAlert", module: CollectAlertModule },
      { path: "trace-collector/publishWindow", module: PublishWindowModule },
      { path: "trace-collector/pruneDigest", module: PruneDigestModule },
      { path: "trace-collector/publishSummary", module: PublishSummaryModule },
      { path: "trace-collector/reconcileCheckpoint", module: ReconcileCheckpointModule },
    ]),
  ],
  controllers: [HealthController],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(multer().any());
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
