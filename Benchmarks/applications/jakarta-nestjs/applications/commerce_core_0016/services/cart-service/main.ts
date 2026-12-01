import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { UpdateCart } from "./cart_update";
import { CollectSnapshot } from "./collect_snapshot";
import { RotateIndex } from "./rotate_index";
import { NormalizeConfig } from "./normalize_config";
import { MergeSummary } from "./merge_summary";
import { AnnotateManifest } from "./annotate_manifest";
import { FetchConfig } from "./fetch_config";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, UpdateCart, CollectSnapshot, RotateIndex, NormalizeConfig, MergeSummary, AnnotateManifest, FetchConfig],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
