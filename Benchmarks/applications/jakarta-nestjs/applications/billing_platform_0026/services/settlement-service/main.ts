import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { RunSettlement } from "./settlement_batch";
import { FetchBundle } from "./fetch_bundle";
import { ResolveStatement } from "./resolve_statement";
import { MergeBundle } from "./merge_bundle";
import { ExportBatch } from "./export_batch";
import { AnnotateManifest } from "./annotate_manifest";
import { PublishManifest } from "./publish_manifest";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RunSettlement, FetchBundle, ResolveStatement, MergeBundle, ExportBatch, AnnotateManifest, PublishManifest],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
