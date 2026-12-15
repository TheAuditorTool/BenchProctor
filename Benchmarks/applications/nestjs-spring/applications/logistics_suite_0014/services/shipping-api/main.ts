import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { QuoteShipment } from "./shipment_quote";
import { PublishIndex } from "./publish_index";
import { VerifyShipment } from "./verify_shipment";
import { VerifyHeader } from "./verify_header";
import { SummarizeWindow } from "./summarize_window";
import { FormatShipment } from "./format_shipment";
import { LoadIndex } from "./load_index";
import { ExportWindow } from "./export_window";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, QuoteShipment, PublishIndex, VerifyShipment, VerifyHeader, SummarizeWindow, FormatShipment, LoadIndex, ExportWindow],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
