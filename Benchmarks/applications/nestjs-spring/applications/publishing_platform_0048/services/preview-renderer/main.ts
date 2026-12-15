import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { RenderPreview } from "./preview_render";
import { FormatPolicy } from "./format_policy";
import { FetchRecord } from "./fetch_record";
import { BuildSnapshot } from "./build_snapshot";
import { EnrichProfile } from "./enrich_profile";
import { CollectTaxonomy } from "./collect_taxonomy";
import { ArchiveHeader } from "./archive_header";
import { ResolveLedger } from "./resolve_ledger";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RenderPreview, FormatPolicy, FetchRecord, BuildSnapshot, EnrichProfile, CollectTaxonomy, ArchiveHeader, ResolveLedger],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(multer().any());
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
