import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { SendDunningNotice } from "./dunning_notice";
import { FormatBundle } from "./format_bundle";
import { VerifyLedger } from "./verify_ledger";
import { PruneCharge } from "./prune_charge";
import { ArchiveDigest } from "./archive_digest";
import { CompactIndex } from "./compact_index";
import { NormalizeSnapshot } from "./normalize_snapshot";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, SendDunningNotice, FormatBundle, VerifyLedger, PruneCharge, ArchiveDigest, CompactIndex, NormalizeSnapshot],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
