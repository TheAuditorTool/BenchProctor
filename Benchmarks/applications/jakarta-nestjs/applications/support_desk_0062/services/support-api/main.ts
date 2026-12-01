import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { CreateTicket } from "./ticket_create";
import { ResolveThreshold } from "./resolve_threshold";
import { SummarizeProfile } from "./summarize_profile";
import { LoadRoster } from "./load_roster";
import { PruneThreshold } from "./prune_threshold";
import { PruneProfile } from "./prune_profile";
import { MergeRoster } from "./merge_roster";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, CreateTicket, ResolveThreshold, SummarizeProfile, LoadRoster, PruneThreshold, PruneProfile, MergeRoster],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
