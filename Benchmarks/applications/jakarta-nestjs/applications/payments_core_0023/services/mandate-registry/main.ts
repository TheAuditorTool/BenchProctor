import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import multer from "multer";

import { RegisterMandate } from "./mandate_register";
import { BuildDigest } from "./build_digest";
import { ReconcileBundle } from "./reconcile_bundle";
import { RenderConfig } from "./render_config";
import { ReconcileHeader } from "./reconcile_header";
import { LoadRoster } from "./load_roster";
import { AnnotateDigest } from "./annotate_digest";
import { AuditManifest } from "./audit_manifest";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RegisterMandate, BuildDigest, ReconcileBundle, RenderConfig, ReconcileHeader, LoadRoster, AnnotateDigest, AuditManifest],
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
