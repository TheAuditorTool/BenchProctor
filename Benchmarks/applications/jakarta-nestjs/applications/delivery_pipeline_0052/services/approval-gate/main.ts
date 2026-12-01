import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { RequestApproval } from "./approval_request";
import { PublishRoster } from "./publish_roster";
import { ValidateRelease } from "./validate_release";
import { ExportProfile } from "./export_profile";
import { CompactManifest } from "./compact_manifest";
import { ResolveRecord } from "./resolve_record";
import { PruneDigest } from "./prune_digest";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RequestApproval, PublishRoster, ValidateRelease, ExportProfile, CompactManifest, ResolveRecord, PruneDigest],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
