import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { UpdateCart } from "./cart_update";
import { PublishHeader } from "./publish_header";
import { SummarizePromotion } from "./summarize_promotion";
import { FormatManifest } from "./format_manifest";
import { VerifyIndex } from "./verify_index";
import { LoadHeader } from "./load_header";
import { NormalizeWindow } from "./normalize_window";
import { AnnotateManifest } from "./annotate_manifest";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, UpdateCart, PublishHeader, SummarizePromotion, FormatManifest, VerifyIndex, LoadHeader, NormalizeWindow, AnnotateManifest],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
