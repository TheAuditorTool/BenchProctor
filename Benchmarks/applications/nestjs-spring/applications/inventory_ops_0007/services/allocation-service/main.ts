import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import cookieParser from "cookie-parser";

import { SolveAllocation } from "./allocation_solve";
import { RenderStock } from "./render_stock";
import { PublishSnapshot } from "./publish_snapshot";
import { RenderRoster } from "./render_roster";
import { ValidateSupplier } from "./validate_supplier";
import { FetchReport } from "./fetch_report";
import { FormatHeader } from "./format_header";
import { PublishCheckpoint } from "./publish_checkpoint";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, SolveAllocation, RenderStock, PublishSnapshot, RenderRoster, ValidateSupplier, FetchReport, FormatHeader, PublishCheckpoint],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
