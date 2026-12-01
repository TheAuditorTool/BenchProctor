import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import cookieParser from "cookie-parser";

import { BuildManifest } from "./manifest_build";
import { NormalizeWaybill } from "./normalize_waybill";
import { RotateShipment } from "./rotate_shipment";
import { ResolveDigest } from "./resolve_digest";
import { VerifyRoster } from "./verify_roster";
import { RenderConfig } from "./render_config";
import { AnnotatePolicy } from "./annotate_policy";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, BuildManifest, NormalizeWaybill, RotateShipment, ResolveDigest, VerifyRoster, RenderConfig, AnnotatePolicy],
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
