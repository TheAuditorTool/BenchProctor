import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { UploadAsset } from "./asset_upload";
import { AnnotateManifest } from "./annotate_manifest";
import { RenderDigest } from "./render_digest";
import { ValidateRecord } from "./validate_record";
import { FetchDigest } from "./fetch_digest";
import { MergeHeader } from "./merge_header";
import { RotateRendition } from "./rotate_rendition";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, UploadAsset, AnnotateManifest, RenderDigest, ValidateRecord, FetchDigest, MergeHeader, RotateRendition],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
