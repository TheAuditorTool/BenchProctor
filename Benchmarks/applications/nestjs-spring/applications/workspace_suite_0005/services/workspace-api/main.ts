import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import cookieParser from "cookie-parser";

import { OpenWorkspace } from "./workspace_open";
import { RotateThreshold } from "./rotate_threshold";
import { AuditReceipt } from "./audit_receipt";
import { FetchDigest } from "./fetch_digest";
import { ArchiveDigest } from "./archive_digest";
import { RotateBundle } from "./rotate_bundle";
import { VerifyComment } from "./verify_comment";
import { ReconcileThreshold } from "./reconcile_threshold";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, OpenWorkspace, RotateThreshold, AuditReceipt, FetchDigest, ArchiveDigest, RotateBundle, VerifyComment, ReconcileThreshold],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
