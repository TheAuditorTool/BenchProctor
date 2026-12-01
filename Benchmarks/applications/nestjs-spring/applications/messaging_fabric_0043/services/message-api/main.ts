import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import multer from "multer";

import { PublishMessage } from "./message_publish";
import { VerifySnapshot } from "./verify_snapshot";
import { SummarizePolicy } from "./summarize_policy";
import { RotateThreshold } from "./rotate_threshold";
import { PublishLedger } from "./publish_ledger";
import { SummarizeLedger } from "./summarize_ledger";
import { MergeReceipt } from "./merge_receipt";
import { FetchDelivery } from "./fetch_delivery";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, PublishMessage, VerifySnapshot, SummarizePolicy, RotateThreshold, PublishLedger, SummarizeLedger, MergeReceipt, FetchDelivery],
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
