import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { RouteTicket } from "./ticket_route";
import { ValidateLedger } from "./validate_ledger";
import { RenderBundle } from "./render_bundle";
import { RenderProfile } from "./render_profile";
import { VerifySummary } from "./verify_summary";
import { BuildManifest } from "./build_manifest";
import { SummarizeSurvey } from "./summarize_survey";
import { AnnotatePolicy } from "./annotate_policy";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RouteTicket, ValidateLedger, RenderBundle, RenderProfile, VerifySummary, BuildManifest, SummarizeSurvey, AnnotatePolicy],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
