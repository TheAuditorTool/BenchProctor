import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import multer from "multer";

import { InviteMember } from "./member_invite";
import { CompactDigest } from "./compact_digest";
import { ValidateWorkspace } from "./validate_workspace";
import { SummarizeMembership } from "./summarize_membership";
import { ResolveBatch } from "./resolve_batch";
import { PublishCheckpoint } from "./publish_checkpoint";
import { ExportMembership } from "./export_membership";
import { BuildDigest } from "./build_digest";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, InviteMember, CompactDigest, ValidateWorkspace, SummarizeMembership, ResolveBatch, PublishCheckpoint, ExportMembership, BuildDigest],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
