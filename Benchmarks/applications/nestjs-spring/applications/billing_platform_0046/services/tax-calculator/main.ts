import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { ComputeTax } from "./tax_rate";
import { FormatBatch } from "./format_batch";
import { AuditSummary } from "./audit_summary";
import { BuildLedger } from "./build_ledger";
import { LoadStatement } from "./load_statement";
import { PruneCharge } from "./prune_charge";
import { PruneDunning } from "./prune_dunning";
import { LoadDigest } from "./load_digest";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, ComputeTax, FormatBatch, AuditSummary, BuildLedger, LoadStatement, PruneCharge, PruneDunning, LoadDigest],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(multer().any());
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
