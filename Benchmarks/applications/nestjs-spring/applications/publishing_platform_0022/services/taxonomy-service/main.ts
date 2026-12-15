import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";
import cookieParser from "cookie-parser";

import { TagTaxonomy } from "./taxonomy_tag";
import { BuildProfile } from "./build_profile";
import { RotateTaxonomy } from "./rotate_taxonomy";
import { BuildManifest } from "./build_manifest";
import { PublishBundle } from "./publish_bundle";
import { NormalizeRecord } from "./normalize_record";
import { VerifyArticle } from "./verify_article";
import { ExportProfile } from "./export_profile";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, TagTaxonomy, BuildProfile, RotateTaxonomy, BuildManifest, PublishBundle, NormalizeRecord, VerifyArticle, ExportProfile],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
