import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { RenderThumbnail } from "./thumbnail_render";
import { RenderReport } from "./render_report";
import { NormalizeSummary } from "./normalize_summary";
import { FormatAsset } from "./format_asset";
import { ReconcileSnapshot } from "./reconcile_snapshot";
import { RotateReceipt } from "./rotate_receipt";
import { ExportSummary } from "./export_summary";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RenderThumbnail, RenderReport, NormalizeSummary, FormatAsset, ReconcileSnapshot, RotateReceipt, ExportSummary],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
