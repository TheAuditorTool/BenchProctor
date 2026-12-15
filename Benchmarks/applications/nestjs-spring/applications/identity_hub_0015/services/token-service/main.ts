import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { MintToken } from "./token_mint";
import { SummarizeReceipt } from "./summarize_receipt";
import { ArchiveWindow } from "./archive_window";
import { ValidateReceipt } from "./validate_receipt";
import { VerifyLedger } from "./verify_ledger";
import { ExportCheckpoint } from "./export_checkpoint";
import { NormalizeRoster } from "./normalize_roster";
import { NormalizeManifest } from "./normalize_manifest";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, MintToken, SummarizeReceipt, ArchiveWindow, ValidateReceipt, VerifyLedger, ExportCheckpoint, NormalizeRoster, NormalizeManifest],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
