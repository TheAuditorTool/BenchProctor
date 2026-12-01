import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { InviteMember } from "./member_invite";
import { ValidateSnapshot } from "./validate_snapshot";
import { BuildRoster } from "./build_roster";
import { FetchConfig } from "./fetch_config";
import { FormatProfile } from "./format_profile";
import { RenderProfile } from "./render_profile";
import { ValidateRoster } from "./validate_roster";
import { FetchSnapshot } from "./fetch_snapshot";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, InviteMember, ValidateSnapshot, BuildRoster, FetchConfig, FormatProfile, RenderProfile, ValidateRoster, FetchSnapshot],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
