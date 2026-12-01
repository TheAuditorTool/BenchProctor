import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { ApplyMacro } from "./macro_apply";
import { RenderThreshold } from "./render_threshold";
import { SummarizeRoster } from "./summarize_roster";
import { SummarizeHeader } from "./summarize_header";
import { BuildWindow } from "./build_window";
import { VerifyConfig } from "./verify_config";
import { ResolveSnapshot } from "./resolve_snapshot";
import { SummarizeSnapshot } from "./summarize_snapshot";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, ApplyMacro, RenderThreshold, SummarizeRoster, SummarizeHeader, BuildWindow, VerifyConfig, ResolveSnapshot, SummarizeSnapshot],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
