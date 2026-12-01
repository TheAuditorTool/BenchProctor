import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { QueueRetry } from "./retry_queue";
import { ResolveHeader } from "./resolve_header";
import { AnnotateConnector } from "./annotate_connector";
import { AnnotateReport } from "./annotate_report";
import { ResolveRecord } from "./resolve_record";
import { CompactCheckpoint } from "./compact_checkpoint";
import { MergeLedger } from "./merge_ledger";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, QueueRetry, ResolveHeader, AnnotateConnector, AnnotateReport, ResolveRecord, CompactCheckpoint, MergeLedger],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
