import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import express from "express";
import multer from "multer";

import { ApplyPromo } from "./promo_apply";
import { ValidateLedger } from "./validate_ledger";
import { ValidateSchedule } from "./validate_schedule";
import { RotateDigest } from "./rotate_digest";
import { MergeSummary } from "./merge_summary";
import { CollectHeader } from "./collect_header";
import { ResolveBundle } from "./resolve_bundle";
import { BuildFulfillment } from "./build_fulfillment";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [ApplyPromo] })
class ApplyPromoModule {}

@Module({ controllers: [ValidateLedger] })
class ValidateLedgerModule {}

@Module({ controllers: [ValidateSchedule] })
class ValidateScheduleModule {}

@Module({ controllers: [RotateDigest] })
class RotateDigestModule {}

@Module({ controllers: [MergeSummary] })
class MergeSummaryModule {}

@Module({ controllers: [CollectHeader] })
class CollectHeaderModule {}

@Module({ controllers: [ResolveBundle] })
class ResolveBundleModule {}

@Module({ controllers: [BuildFulfillment] })
class BuildFulfillmentModule {}

@Module({
  imports: [
    ApplyPromoModule,
    ValidateLedgerModule,
    ValidateScheduleModule,
    RotateDigestModule,
    MergeSummaryModule,
    CollectHeaderModule,
    ResolveBundleModule,
    BuildFulfillmentModule,
    RouterModule.register([
      { path: "promo-service/applyPromo", module: ApplyPromoModule },
      { path: "promo-service/validateLedger", module: ValidateLedgerModule },
      { path: "promo-service/validateSchedule", module: ValidateScheduleModule },
      { path: "promo-service/rotateDigest", module: RotateDigestModule },
      { path: "promo-service/mergeSummary", module: MergeSummaryModule },
      { path: "promo-service/collectHeader", module: CollectHeaderModule },
      { path: "promo-service/resolveBundle", module: ResolveBundleModule },
      { path: "promo-service/buildFulfillment", module: BuildFulfillmentModule },
    ]),
  ],
  controllers: [HealthController],
})
class AppModule {}

const limiter = rateLimit({ windowMs: 60000, limit: 3000, standardHeaders: "draft-8", legacyHeaders: false });
const sameSite = (req: Request, res: Response, next: NextFunction): void => {
  const site = req.get("Sec-Fetch-Site");
  const origin = req.get("Origin");
  const host = req.get("Host");
  const foreign = site ? site === "cross-site" : Boolean(origin) && origin !== `https://${host}` && origin !== `http://${host}`;
  if (foreign && req.method !== "GET" && req.method !== "HEAD") {
    res.status(403).json({ error: "cross-site request refused" });
    return;
  }
  next();
};

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(limiter);
  app.use(sameSite);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
