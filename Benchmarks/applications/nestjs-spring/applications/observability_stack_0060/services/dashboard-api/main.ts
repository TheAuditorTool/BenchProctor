import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import cookieParser from "cookie-parser";

import { QueryDashboard } from "./dashboard_query";
import { ResolveReceipt } from "./resolve_receipt";
import { NormalizeMetric } from "./normalize_metric";
import { VerifyAlert } from "./verify_alert";
import { BuildDigest } from "./build_digest";
import { PublishSummary } from "./publish_summary";
import { FormatTrace } from "./format_trace";
import { MergeReceipt } from "./merge_receipt";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, QueryDashboard, ResolveReceipt, NormalizeMetric, VerifyAlert, BuildDigest, PublishSummary, FormatTrace, MergeReceipt],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
