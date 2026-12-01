import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import cookieParser from "cookie-parser";

import { PublishMessage } from "./message_publish";
import { EnrichDelivery } from "./enrich_delivery";
import { RenderSubscription } from "./render_subscription";
import { ReconcileManifest } from "./reconcile_manifest";
import { ResolveReport } from "./resolve_report";
import { ResolveManifest } from "./resolve_manifest";
import { PruneThreshold } from "./prune_threshold";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, PublishMessage, EnrichDelivery, RenderSubscription, ReconcileManifest, ResolveReport, ResolveManifest, PruneThreshold],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
