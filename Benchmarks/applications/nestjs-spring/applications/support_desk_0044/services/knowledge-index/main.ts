import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { SearchKnowledge } from "./knowledge_search";
import { VerifyManifest } from "./verify_manifest";
import { AnnotateSummary } from "./annotate_summary";
import { ResolveProfile } from "./resolve_profile";
import { RenderRoster } from "./render_roster";
import { SummarizeReceipt } from "./summarize_receipt";
import { NormalizePolicy } from "./normalize_policy";
import { LoadCheckpoint } from "./load_checkpoint";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, SearchKnowledge, VerifyManifest, AnnotateSummary, ResolveProfile, RenderRoster, SummarizeReceipt, NormalizePolicy, LoadCheckpoint],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
