import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import cookieParser from "cookie-parser";

import { GrantShare } from "./share_grant";
import { RenderWorkspace } from "./render_workspace";
import { RenderThreshold } from "./render_threshold";
import { SummarizeRecord } from "./summarize_record";
import { CompactRecord } from "./compact_record";
import { ArchiveRoster } from "./archive_roster";
import { CollectIndex } from "./collect_index";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, GrantShare, RenderWorkspace, RenderThreshold, SummarizeRecord, CompactRecord, ArchiveRoster, CollectIndex],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
