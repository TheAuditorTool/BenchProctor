import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { RaiseEscalation } from "./escalation_raise";
import { MergeIndex } from "./merge_index";
import { FetchHeader } from "./fetch_header";
import { CompactPolicy } from "./compact_policy";
import { PublishReceipt } from "./publish_receipt";
import { CollectCheckpoint } from "./collect_checkpoint";
import { VerifyProfile } from "./verify_profile";
import { EnrichSurvey } from "./enrich_survey";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RaiseEscalation, MergeIndex, FetchHeader, CompactPolicy, PublishReceipt, CollectCheckpoint, VerifyProfile, EnrichSurvey],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
