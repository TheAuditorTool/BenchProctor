import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import multer from "multer";
import cookieParser from "cookie-parser";

import { QuotePrice } from "./price_quote";
import { BuildPromotion } from "./build_promotion";
import { AuditIndex } from "./audit_index";
import { SummarizeThreshold } from "./summarize_threshold";
import { PruneWindow } from "./prune_window";
import { FormatSchedule } from "./format_schedule";
import { AnnotateLedger } from "./annotate_ledger";
import { AnnotateConfig } from "./annotate_config";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, QuotePrice, BuildPromotion, AuditIndex, SummarizeThreshold, PruneWindow, FormatSchedule, AnnotateLedger, AnnotateConfig],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(multer().any());
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
