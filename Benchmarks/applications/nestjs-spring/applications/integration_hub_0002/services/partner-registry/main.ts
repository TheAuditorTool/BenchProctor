import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import cookieParser from "cookie-parser";

import { RegisterPartner } from "./partner_register";
import { MergeBatch } from "./merge_batch";
import { LoadRecord } from "./load_record";
import { AuditBatch } from "./audit_batch";
import { VerifyReceipt } from "./verify_receipt";
import { LoadManifest } from "./load_manifest";
import { ResolveWindow } from "./resolve_window";
import { ReconcileConnector } from "./reconcile_connector";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RegisterPartner, MergeBatch, LoadRecord, AuditBatch, VerifyReceipt, LoadManifest, ResolveWindow, ReconcileConnector],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
