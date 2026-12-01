import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { RouteTicket } from "./ticket_route";
import { SummarizeSchedule } from "./summarize_schedule";
import { CompactBundle } from "./compact_bundle";
import { ResolveSchedule } from "./resolve_schedule";
import { BuildMacro } from "./build_macro";
import { VerifyPolicy } from "./verify_policy";
import { ResolveTicket } from "./resolve_ticket";
import { BuildRoster } from "./build_roster";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RouteTicket, SummarizeSchedule, CompactBundle, ResolveSchedule, BuildMacro, VerifyPolicy, ResolveTicket, BuildRoster],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
