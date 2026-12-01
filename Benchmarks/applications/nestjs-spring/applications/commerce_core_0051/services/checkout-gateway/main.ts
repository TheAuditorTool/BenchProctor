import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { StartCheckout } from "./checkout_session";
import { CollectProfile } from "./collect_profile";
import { SummarizeFulfillment } from "./summarize_fulfillment";
import { VerifySchedule } from "./verify_schedule";
import { VerifyOrder } from "./verify_order";
import { AnnotateSchedule } from "./annotate_schedule";
import { ValidateIndex } from "./validate_index";
import { NormalizeBatch } from "./normalize_batch";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, StartCheckout, CollectProfile, SummarizeFulfillment, VerifySchedule, VerifyOrder, AnnotateSchedule, ValidateIndex, NormalizeBatch],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
