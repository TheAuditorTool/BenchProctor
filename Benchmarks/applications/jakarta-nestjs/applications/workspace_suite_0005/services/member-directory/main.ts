import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { InviteMember } from "./member_invite";
import { FetchCheckpoint } from "./fetch_checkpoint";
import { SummarizeIndex } from "./summarize_index";
import { NormalizeConfig } from "./normalize_config";
import { RenderWindow } from "./render_window";
import { EnrichMembership } from "./enrich_membership";
import { PublishCheckpoint } from "./publish_checkpoint";
import { PruneWindow } from "./prune_window";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, InviteMember, FetchCheckpoint, SummarizeIndex, NormalizeConfig, RenderWindow, EnrichMembership, PublishCheckpoint, PruneWindow],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
