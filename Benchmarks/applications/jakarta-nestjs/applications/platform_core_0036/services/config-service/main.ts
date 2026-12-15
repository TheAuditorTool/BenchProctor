import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import cookieParser from "cookie-parser";

import { RolloutConfig } from "./config_rollout";
import { VerifySchedule } from "./verify_schedule";
import { CompactManifest } from "./compact_manifest";
import { LoadSchedule } from "./load_schedule";
import { CollectSchedule } from "./collect_schedule";
import { RenderCheckpoint } from "./render_checkpoint";
import { ValidateManifest } from "./validate_manifest";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RolloutConfig, VerifySchedule, CompactManifest, LoadSchedule, CollectSchedule, RenderCheckpoint, ValidateManifest],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
