import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { ConfigureSample } from "./sample_config";
import { AnnotateTrace } from "./annotate_trace";
import { FetchReceipt } from "./fetch_receipt";
import { MergeRecord } from "./merge_record";
import { VerifyThreshold } from "./verify_threshold";
import { RotateTrace } from "./rotate_trace";
import { AuditMetric } from "./audit_metric";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, ConfigureSample, AnnotateTrace, FetchReceipt, MergeRecord, VerifyThreshold, RotateTrace, AuditMetric],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
