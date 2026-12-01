import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import cookieParser from "cookie-parser";

import { RouteTicket } from "./ticket_route";
import { RotateTicket } from "./rotate_ticket";
import { PublishDigest } from "./publish_digest";
import { NormalizeEscalation } from "./normalize_escalation";
import { ArchiveEscalation } from "./archive_escalation";
import { RenderEscalation } from "./render_escalation";
import { LoadWindow } from "./load_window";
import { BuildWindow } from "./build_window";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RouteTicket, RotateTicket, PublishDigest, NormalizeEscalation, ArchiveEscalation, RenderEscalation, LoadWindow, BuildWindow],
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
