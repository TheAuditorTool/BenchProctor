import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import cookieParser from "cookie-parser";

import { RunDeploy } from "./deploy_run";
import { PruneRelease } from "./prune_release";
import { VerifyReceipt } from "./verify_receipt";
import { ResolveCheckpoint } from "./resolve_checkpoint";
import { VerifyCanary } from "./verify_canary";
import { FetchManifest } from "./fetch_manifest";
import { BuildCanary } from "./build_canary";
import { AnnotatePolicy } from "./annotate_policy";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RunDeploy, PruneRelease, VerifyReceipt, ResolveCheckpoint, VerifyCanary, FetchManifest, BuildCanary, AnnotatePolicy],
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
