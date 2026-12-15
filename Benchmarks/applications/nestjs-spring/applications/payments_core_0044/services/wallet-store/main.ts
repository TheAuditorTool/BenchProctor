import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { CreditWallet } from "./wallet_credit";
import { PublishDigest } from "./publish_digest";
import { AuditDispute } from "./audit_dispute";
import { RenderSchedule } from "./render_schedule";
import { PublishMandate } from "./publish_mandate";
import { NormalizeBatch } from "./normalize_batch";
import { BuildIndex } from "./build_index";
import { CompactIndex } from "./compact_index";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, CreditWallet, PublishDigest, AuditDispute, RenderSchedule, PublishMandate, NormalizeBatch, BuildIndex, CompactIndex],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
