import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { BuildChangelog } from "./changelog_build";
import { NormalizeWindow } from "./normalize_window";
import { RotateReport } from "./rotate_report";
import { AnnotateWindow } from "./annotate_window";
import { FetchRecord } from "./fetch_record";
import { ResolveRoster } from "./resolve_roster";
import { CompactThreshold } from "./compact_threshold";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, BuildChangelog, NormalizeWindow, RotateReport, AnnotateWindow, FetchRecord, ResolveRoster, CompactThreshold],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
