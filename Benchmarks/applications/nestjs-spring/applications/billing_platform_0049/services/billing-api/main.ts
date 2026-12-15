import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import session from "express-session";

import { SubmitInvoice } from "./invoice_intake";
import { ReconcileCheckpoint } from "./reconcile_checkpoint";
import { ValidateSnapshot } from "./validate_snapshot";
import { CollectManifest } from "./collect_manifest";
import { FetchSchedule } from "./fetch_schedule";
import { AnnotateBatch } from "./annotate_batch";
import { ValidateSummary } from "./validate_summary";
import { PublishThreshold } from "./publish_threshold";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [SubmitInvoice] })
class SubmitInvoiceModule {}

@Module({ controllers: [ReconcileCheckpoint] })
class ReconcileCheckpointModule {}

@Module({ controllers: [ValidateSnapshot] })
class ValidateSnapshotModule {}

@Module({ controllers: [CollectManifest] })
class CollectManifestModule {}

@Module({ controllers: [FetchSchedule] })
class FetchScheduleModule {}

@Module({ controllers: [AnnotateBatch] })
class AnnotateBatchModule {}

@Module({ controllers: [ValidateSummary] })
class ValidateSummaryModule {}

@Module({ controllers: [PublishThreshold] })
class PublishThresholdModule {}

@Module({
  imports: [
    SubmitInvoiceModule,
    ReconcileCheckpointModule,
    ValidateSnapshotModule,
    CollectManifestModule,
    FetchScheduleModule,
    AnnotateBatchModule,
    ValidateSummaryModule,
    PublishThresholdModule,
    RouterModule.register([
      { path: "billing-api/submitInvoice", module: SubmitInvoiceModule },
      { path: "billing-api/reconcileCheckpoint", module: ReconcileCheckpointModule },
      { path: "billing-api/validateSnapshot", module: ValidateSnapshotModule },
      { path: "billing-api/collectManifest", module: CollectManifestModule },
      { path: "billing-api/fetchSchedule", module: FetchScheduleModule },
      { path: "billing-api/annotateBatch", module: AnnotateBatchModule },
      { path: "billing-api/validateSummary", module: ValidateSummaryModule },
      { path: "billing-api/publishThreshold", module: PublishThresholdModule },
    ]),
  ],
  controllers: [HealthController],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
