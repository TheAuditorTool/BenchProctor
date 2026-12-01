import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import multer from "multer";
import cookieParser from "cookie-parser";

import { SendDunningNotice } from "./dunning_notice";
import { AuditIndex } from "./audit_index";
import { ValidateProfile } from "./validate_profile";
import { FetchStatement } from "./fetch_statement";
import { PruneDunning } from "./prune_dunning";
import { BuildRecord } from "./build_record";
import { LoadInvoice } from "./load_invoice";
import { PublishSummary } from "./publish_summary";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, SendDunningNotice, AuditIndex, ValidateProfile, FetchStatement, PruneDunning, BuildRecord, LoadInvoice, PublishSummary],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(multer().any());
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
