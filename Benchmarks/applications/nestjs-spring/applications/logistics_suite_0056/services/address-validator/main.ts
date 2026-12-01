import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { ValidateAddress } from "./address_validate";
import { LoadLedger } from "./load_ledger";
import { FetchShipment } from "./fetch_shipment";
import { RotateProfile } from "./rotate_profile";
import { VerifyCarrier } from "./verify_carrier";
import { PruneConfig } from "./prune_config";
import { MergeWindow } from "./merge_window";
import { NormalizeWindow } from "./normalize_window";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, ValidateAddress, LoadLedger, FetchShipment, RotateProfile, VerifyCarrier, PruneConfig, MergeWindow, NormalizeWindow],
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
