import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import multer from "multer";

import { InviteMember } from "./member_invite";
import { RotateWindow } from "./rotate_window";
import { ReconcileRoster } from "./reconcile_roster";
import { ReconcileProfile } from "./reconcile_profile";
import { AuditWorkspace } from "./audit_workspace";
import { ExportDigest } from "./export_digest";
import { RotateMembership } from "./rotate_membership";
import { BuildCheckpoint } from "./build_checkpoint";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, InviteMember, RotateWindow, ReconcileRoster, ReconcileProfile, AuditWorkspace, ExportDigest, RotateMembership, BuildCheckpoint],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
