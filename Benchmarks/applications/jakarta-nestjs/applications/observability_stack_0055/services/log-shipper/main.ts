import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { ShipLog } from "./log_ship";
import { PublishIndex } from "./publish_index";
import { BuildTrace } from "./build_trace";
import { MergeWindow } from "./merge_window";
import { SummarizeThreshold } from "./summarize_threshold";
import { CompactAlert } from "./compact_alert";
import { ValidateHeader } from "./validate_header";
import { MergeMetric } from "./merge_metric";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, ShipLog, PublishIndex, BuildTrace, MergeWindow, SummarizeThreshold, CompactAlert, ValidateHeader, MergeMetric],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
