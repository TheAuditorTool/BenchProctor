import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { OpenDispute } from "./dispute_open";
import { VerifyWindow } from "./verify_window";
import { VerifyIndex } from "./verify_index";
import { BuildDigest } from "./build_digest";
import { AnnotateMandate } from "./annotate_mandate";
import { ExportConfig } from "./export_config";
import { ResolvePayout } from "./resolve_payout";
import { VerifyReceipt } from "./verify_receipt";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, OpenDispute, VerifyWindow, VerifyIndex, BuildDigest, AnnotateMandate, ExportConfig, ResolvePayout, VerifyReceipt],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
