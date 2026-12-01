import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { RegisterMandate } from "./mandate_register";
import { SummarizeReport } from "./summarize_report";
import { BuildProfile } from "./build_profile";
import { MergeDispute } from "./merge_dispute";
import { RotatePayout } from "./rotate_payout";
import { CollectHeader } from "./collect_header";
import { RenderBundle } from "./render_bundle";
import { FormatPayout } from "./format_payout";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RegisterMandate, SummarizeReport, BuildProfile, MergeDispute, RotatePayout, CollectHeader, RenderBundle, FormatPayout],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
