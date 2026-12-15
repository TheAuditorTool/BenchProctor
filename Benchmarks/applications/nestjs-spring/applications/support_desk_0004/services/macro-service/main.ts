import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import cookieParser from "cookie-parser";

import { ApplyMacro } from "./macro_apply";
import { SummarizeCheckpoint } from "./summarize_checkpoint";
import { RenderBatch } from "./render_batch";
import { CompactSnapshot } from "./compact_snapshot";
import { FormatLedger } from "./format_ledger";
import { CompactReport } from "./compact_report";
import { NormalizeTicket } from "./normalize_ticket";
import { NormalizeRecord } from "./normalize_record";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, ApplyMacro, SummarizeCheckpoint, RenderBatch, CompactSnapshot, FormatLedger, CompactReport, NormalizeTicket, NormalizeRecord],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
