import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { RouteAlert } from "./alert_route";
import { RenderAlert } from "./render_alert";
import { CollectThreshold } from "./collect_threshold";
import { AuditIndex } from "./audit_index";
import { ValidateHeader } from "./validate_header";
import { LoadProfile } from "./load_profile";
import { ResolveTrace } from "./resolve_trace";
import { BuildCheckpoint } from "./build_checkpoint";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RouteAlert, RenderAlert, CollectThreshold, AuditIndex, ValidateHeader, LoadProfile, ResolveTrace, BuildCheckpoint],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
