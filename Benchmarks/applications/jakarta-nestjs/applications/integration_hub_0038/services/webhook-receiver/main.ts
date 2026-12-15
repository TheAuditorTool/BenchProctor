import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { AcceptWebhook } from "./webhook_accept";
import { RenderMapping } from "./render_mapping";
import { AuditWindow } from "./audit_window";
import { AnnotateSchedule } from "./annotate_schedule";
import { CollectMapping } from "./collect_mapping";
import { FetchBundle } from "./fetch_bundle";
import { EnrichReceipt } from "./enrich_receipt";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, AcceptWebhook, RenderMapping, AuditWindow, AnnotateSchedule, CollectMapping, FetchBundle, EnrichReceipt],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
