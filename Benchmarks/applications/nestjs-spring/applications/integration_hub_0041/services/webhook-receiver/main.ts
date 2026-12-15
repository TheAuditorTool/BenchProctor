import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import session from "express-session";
import express from "express";
import multer from "multer";

import { AcceptWebhook } from "./webhook_accept";
import { LoadSchedule } from "./load_schedule";
import { PruneRecord } from "./prune_record";
import { ValidateThreshold } from "./validate_threshold";
import { CompactManifest } from "./compact_manifest";
import { ValidateDigest } from "./validate_digest";
import { SummarizeRecord } from "./summarize_record";
import { RenderWebhook } from "./render_webhook";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [AcceptWebhook] })
class AcceptWebhookModule {}

@Module({ controllers: [LoadSchedule] })
class LoadScheduleModule {}

@Module({ controllers: [PruneRecord] })
class PruneRecordModule {}

@Module({ controllers: [ValidateThreshold] })
class ValidateThresholdModule {}

@Module({ controllers: [CompactManifest] })
class CompactManifestModule {}

@Module({ controllers: [ValidateDigest] })
class ValidateDigestModule {}

@Module({ controllers: [SummarizeRecord] })
class SummarizeRecordModule {}

@Module({ controllers: [RenderWebhook] })
class RenderWebhookModule {}

@Module({
  imports: [
    AcceptWebhookModule,
    LoadScheduleModule,
    PruneRecordModule,
    ValidateThresholdModule,
    CompactManifestModule,
    ValidateDigestModule,
    SummarizeRecordModule,
    RenderWebhookModule,
    RouterModule.register([
      { path: "webhook-receiver/acceptWebhook", module: AcceptWebhookModule },
      { path: "webhook-receiver/loadSchedule", module: LoadScheduleModule },
      { path: "webhook-receiver/pruneRecord", module: PruneRecordModule },
      { path: "webhook-receiver/validateThreshold", module: ValidateThresholdModule },
      { path: "webhook-receiver/compactManifest", module: CompactManifestModule },
      { path: "webhook-receiver/validateDigest", module: ValidateDigestModule },
      { path: "webhook-receiver/summarizeRecord", module: SummarizeRecordModule },
      { path: "webhook-receiver/renderWebhook", module: RenderWebhookModule },
    ]),
  ],
  controllers: [HealthController],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
