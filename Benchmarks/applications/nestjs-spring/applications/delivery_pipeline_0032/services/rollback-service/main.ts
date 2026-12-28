import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { TriggerRollback } from "./rollback_trigger";
import { CollectBatch } from "./collect_batch";
import { CollectThreshold } from "./collect_threshold";
import { LoadCanary } from "./load_canary";
import { CompactApproval } from "./compact_approval";
import { VerifyThreshold } from "./verify_threshold";
import { VerifySnapshot } from "./verify_snapshot";
import { AuditSchedule } from "./audit_schedule";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, TriggerRollback, CollectBatch, CollectThreshold, LoadCanary, CompactApproval, VerifyThreshold, VerifySnapshot, AuditSchedule],
})
class AppModule {}

const limiter = rateLimit({ windowMs: 60000, limit: 3000, standardHeaders: "draft-8", legacyHeaders: false });
const sameSite = (req: Request, res: Response, next: NextFunction): void => {
  const foreign = req.get("Sec-Fetch-Site") === "cross-site";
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
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
