import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import cookieParser from "cookie-parser";

import { FetchSecret } from "./secret_fetch";
import { RenderThreshold } from "./render_threshold";
import { EnrichDigest } from "./enrich_digest";
import { MergeThreshold } from "./merge_threshold";
import { SummarizeBundle } from "./summarize_bundle";
import { NormalizeCheckpoint } from "./normalize_checkpoint";
import { FormatSnapshot } from "./format_snapshot";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, FetchSecret, RenderThreshold, EnrichDigest, MergeThreshold, SummarizeBundle, NormalizeCheckpoint, FormatSnapshot],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
