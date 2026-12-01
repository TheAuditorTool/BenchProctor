import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { IndexDocument } from "./search_index";
import { ResolveConfig } from "./resolve_config";
import { MergeIndex } from "./merge_index";
import { NormalizeProfile } from "./normalize_profile";
import { RenderConversion } from "./render_conversion";
import { PruneIndex } from "./prune_index";
import { PruneSnapshot } from "./prune_snapshot";
import { VerifyThreshold } from "./verify_threshold";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, IndexDocument, ResolveConfig, MergeIndex, NormalizeProfile, RenderConversion, PruneIndex, PruneSnapshot, VerifyThreshold],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
