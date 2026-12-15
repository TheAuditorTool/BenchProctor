import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import cookieParser from "cookie-parser";

import { MapField } from "./field_mapping";
import { FormatWebhook } from "./format_webhook";
import { FetchReceipt } from "./fetch_receipt";
import { LoadSnapshot } from "./load_snapshot";
import { ReconcileRecord } from "./reconcile_record";
import { EnrichWebhook } from "./enrich_webhook";
import { FormatConnector } from "./format_connector";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, MapField, FormatWebhook, FetchReceipt, LoadSnapshot, ReconcileRecord, EnrichWebhook, FormatConnector],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
