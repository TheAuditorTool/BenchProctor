import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { IndexMetadata } from "./metadata_index";
import { ResolveAsset } from "./resolve_asset";
import { FetchThreshold } from "./fetch_threshold";
import { RotateReceipt } from "./rotate_receipt";
import { AnnotateConfig } from "./annotate_config";
import { RenderRoster } from "./render_roster";
import { SummarizeManifest } from "./summarize_manifest";
import { PublishManifest } from "./publish_manifest";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, IndexMetadata, ResolveAsset, FetchThreshold, RotateReceipt, AnnotateConfig, RenderRoster, SummarizeManifest, PublishManifest],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
