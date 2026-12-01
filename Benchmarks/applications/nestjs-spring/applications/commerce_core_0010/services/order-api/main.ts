import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { PlaceOrder } from "./order_submit";
import { AuditDigest } from "./audit_digest";
import { AuditOrder } from "./audit_order";
import { NormalizeOrder } from "./normalize_order";
import { BuildSummary } from "./build_summary";
import { RenderOrder } from "./render_order";
import { PruneCart } from "./prune_cart";
import { FormatBundle } from "./format_bundle";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, PlaceOrder, AuditDigest, AuditOrder, NormalizeOrder, BuildSummary, RenderOrder, PruneCart, FormatBundle],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
