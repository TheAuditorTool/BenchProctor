import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { UpdateCart } from "./cart_update";
import { ExportFulfillment } from "./export_fulfillment";
import { ValidateManifest } from "./validate_manifest";
import { RenderConfig } from "./render_config";
import { AuditBundle } from "./audit_bundle";
import { ResolveLedger } from "./resolve_ledger";
import { CompactPolicy } from "./compact_policy";
import { NormalizeConfig } from "./normalize_config";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, UpdateCart, ExportFulfillment, ValidateManifest, RenderConfig, AuditBundle, ResolveLedger, CompactPolicy, NormalizeConfig],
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
