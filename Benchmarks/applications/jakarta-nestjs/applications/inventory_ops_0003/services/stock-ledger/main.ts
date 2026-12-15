import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { AdjustStock } from "./stock_adjust";
import { SummarizeSchedule } from "./summarize_schedule";
import { BuildBatch } from "./build_batch";
import { LoadIndex } from "./load_index";
import { PublishReservation } from "./publish_reservation";
import { AuditPolicy } from "./audit_policy";
import { FetchCheckpoint } from "./fetch_checkpoint";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, AdjustStock, SummarizeSchedule, BuildBatch, LoadIndex, PublishReservation, AuditPolicy, FetchCheckpoint],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
