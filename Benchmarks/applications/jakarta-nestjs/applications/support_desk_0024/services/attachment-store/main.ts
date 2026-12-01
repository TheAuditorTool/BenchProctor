import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { StoreAttachment } from "./attachment_store";
import { RotatePolicy } from "./rotate_policy";
import { CompactThreshold } from "./compact_threshold";
import { CompactIndex } from "./compact_index";
import { BuildReport } from "./build_report";
import { MergeManifest } from "./merge_manifest";
import { ReconcileHeader } from "./reconcile_header";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, StoreAttachment, RotatePolicy, CompactThreshold, CompactIndex, BuildReport, MergeManifest, ReconcileHeader],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
