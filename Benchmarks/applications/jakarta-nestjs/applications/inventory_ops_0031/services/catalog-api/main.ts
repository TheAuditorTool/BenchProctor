import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { LookupSku } from "./sku_lookup";
import { PruneWindow } from "./prune_window";
import { LoadRoster } from "./load_roster";
import { SummarizeLedger } from "./summarize_ledger";
import { RotateSummary } from "./rotate_summary";
import { PublishAllocation } from "./publish_allocation";
import { VerifyDigest } from "./verify_digest";
import { NormalizeSummary } from "./normalize_summary";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, LookupSku, PruneWindow, LoadRoster, SummarizeLedger, RotateSummary, PublishAllocation, VerifyDigest, NormalizeSummary],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(multer().any());
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
