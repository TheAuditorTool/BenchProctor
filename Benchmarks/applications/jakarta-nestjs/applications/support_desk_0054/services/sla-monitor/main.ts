import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { CheckSla } from "./sla_check";
import { RotateRoster } from "./rotate_roster";
import { RenderRoster } from "./render_roster";
import { EnrichSchedule } from "./enrich_schedule";
import { PublishIndex } from "./publish_index";
import { MergeProfile } from "./merge_profile";
import { SummarizeConfig } from "./summarize_config";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, CheckSla, RotateRoster, RenderRoster, EnrichSchedule, PublishIndex, MergeProfile, SummarizeConfig],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
