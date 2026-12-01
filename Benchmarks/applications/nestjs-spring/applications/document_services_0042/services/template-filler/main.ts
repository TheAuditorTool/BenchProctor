import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { FillTemplate } from "./template_fill";
import { BuildSchedule } from "./build_schedule";
import { BuildPolicy } from "./build_policy";
import { FormatIndex } from "./format_index";
import { AuditSchedule } from "./audit_schedule";
import { CollectReport } from "./collect_report";
import { MergeWindow } from "./merge_window";
import { ValidateHeader } from "./validate_header";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, FillTemplate, BuildSchedule, BuildPolicy, FormatIndex, AuditSchedule, CollectReport, MergeWindow, ValidateHeader],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
