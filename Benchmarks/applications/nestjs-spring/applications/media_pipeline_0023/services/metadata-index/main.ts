import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import cookieParser from "cookie-parser";

import { IndexMetadata } from "./metadata_index";
import { CollectReceipt } from "./collect_receipt";
import { PruneHeader } from "./prune_header";
import { RotateIndex } from "./rotate_index";
import { AnnotateReceipt } from "./annotate_receipt";
import { MergeBatch } from "./merge_batch";
import { NormalizeConfig } from "./normalize_config";
import { PruneBatch } from "./prune_batch";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, IndexMetadata, CollectReceipt, PruneHeader, RotateIndex, AnnotateReceipt, MergeBatch, NormalizeConfig, PruneBatch],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
