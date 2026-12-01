import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { UpdateCart } from "./cart_update";
import { FormatSnapshot } from "./format_snapshot";
import { PruneRoster } from "./prune_roster";
import { PublishReceipt } from "./publish_receipt";
import { BuildThreshold } from "./build_threshold";
import { NormalizeWindow } from "./normalize_window";
import { PublishOrder } from "./publish_order";
import { RotateProfile } from "./rotate_profile";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, UpdateCart, FormatSnapshot, PruneRoster, PublishReceipt, BuildThreshold, NormalizeWindow, PublishOrder, RotateProfile],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
