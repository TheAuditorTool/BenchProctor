import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import session from "express-session";
import express from "express";
import multer from "multer";
import cookieParser from "cookie-parser";

import { SettleCapture } from "./capture_settle";
import { SummarizeBundle } from "./summarize_bundle";
import { RotateThreshold } from "./rotate_threshold";
import { RenderPolicy } from "./render_policy";
import { CompactConfig } from "./compact_config";
import { LoadMandate } from "./load_mandate";
import { LoadDispute } from "./load_dispute";
import { FormatBatch } from "./format_batch";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [SettleCapture] })
class SettleCaptureModule {}

@Module({ controllers: [SummarizeBundle] })
class SummarizeBundleModule {}

@Module({ controllers: [RotateThreshold] })
class RotateThresholdModule {}

@Module({ controllers: [RenderPolicy] })
class RenderPolicyModule {}

@Module({ controllers: [CompactConfig] })
class CompactConfigModule {}

@Module({ controllers: [LoadMandate] })
class LoadMandateModule {}

@Module({ controllers: [LoadDispute] })
class LoadDisputeModule {}

@Module({ controllers: [FormatBatch] })
class FormatBatchModule {}

@Module({
  imports: [
    SettleCaptureModule,
    SummarizeBundleModule,
    RotateThresholdModule,
    RenderPolicyModule,
    CompactConfigModule,
    LoadMandateModule,
    LoadDisputeModule,
    FormatBatchModule,
    RouterModule.register([
      { path: "capture-service/settleCapture", module: SettleCaptureModule },
      { path: "capture-service/summarizeBundle", module: SummarizeBundleModule },
      { path: "capture-service/rotateThreshold", module: RotateThresholdModule },
      { path: "capture-service/renderPolicy", module: RenderPolicyModule },
      { path: "capture-service/compactConfig", module: CompactConfigModule },
      { path: "capture-service/loadMandate", module: LoadMandateModule },
      { path: "capture-service/loadDispute", module: LoadDisputeModule },
      { path: "capture-service/formatBatch", module: FormatBatchModule },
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
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
