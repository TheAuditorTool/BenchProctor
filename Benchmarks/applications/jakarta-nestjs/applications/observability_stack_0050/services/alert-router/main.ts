import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { RouteAlert } from "./alert_route";
import { ReconcileDigest } from "./reconcile_digest";
import { ResolveBundle } from "./resolve_bundle";
import { AnnotateIndex } from "./annotate_index";
import { ExportRecord } from "./export_record";
import { NormalizeAlert } from "./normalize_alert";
import { NormalizeIndex } from "./normalize_index";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RouteAlert, ReconcileDigest, ResolveBundle, AnnotateIndex, ExportRecord, NormalizeAlert, NormalizeIndex],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
