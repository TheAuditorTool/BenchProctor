import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { TransformPayload } from "./payload_transform";
import { RotateThreshold } from "./rotate_threshold";
import { RotateRoster } from "./rotate_roster";
import { LoadThreshold } from "./load_threshold";
import { RenderWindow } from "./render_window";
import { BuildPartner } from "./build_partner";
import { ValidateThreshold } from "./validate_threshold";
import { RenderSnapshot } from "./render_snapshot";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, TransformPayload, RotateThreshold, RotateRoster, LoadThreshold, RenderWindow, BuildPartner, ValidateThreshold, RenderSnapshot],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(multer().any());
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
