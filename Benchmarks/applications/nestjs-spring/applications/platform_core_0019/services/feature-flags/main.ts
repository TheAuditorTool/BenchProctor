import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import cookieParser from "cookie-parser";

import { EvaluateFlag } from "./flag_evaluate";
import { FetchBundle } from "./fetch_bundle";
import { ResolveFlag } from "./resolve_flag";
import { RenderBundle } from "./render_bundle";
import { VerifyConfig } from "./verify_config";
import { ValidateQuota } from "./validate_quota";
import { ValidateHeader } from "./validate_header";
import { EnrichFlag } from "./enrich_flag";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, EvaluateFlag, FetchBundle, ResolveFlag, RenderBundle, VerifyConfig, ValidateQuota, ValidateHeader, EnrichFlag],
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
