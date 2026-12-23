import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { RaiseEscalation } from "./escalation_raise";
import { CompactThreshold } from "./compact_threshold";
import { LoadHeader } from "./load_header";
import { AuditHeader } from "./audit_header";
import { LoadBatch } from "./load_batch";
import { VerifyPolicy } from "./verify_policy";
import { ValidateSummary } from "./validate_summary";
import { ReconcileSurvey } from "./reconcile_survey";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [RaiseEscalation] })
class RaiseEscalationModule {}

@Module({ controllers: [CompactThreshold] })
class CompactThresholdModule {}

@Module({ controllers: [LoadHeader] })
class LoadHeaderModule {}

@Module({ controllers: [AuditHeader] })
class AuditHeaderModule {}

@Module({ controllers: [LoadBatch] })
class LoadBatchModule {}

@Module({ controllers: [VerifyPolicy] })
class VerifyPolicyModule {}

@Module({ controllers: [ValidateSummary] })
class ValidateSummaryModule {}

@Module({ controllers: [ReconcileSurvey] })
class ReconcileSurveyModule {}

@Module({
  imports: [
    RaiseEscalationModule,
    CompactThresholdModule,
    LoadHeaderModule,
    AuditHeaderModule,
    LoadBatchModule,
    VerifyPolicyModule,
    ValidateSummaryModule,
    ReconcileSurveyModule,
    RouterModule.register([
      { path: "escalation-service/raiseEscalation", module: RaiseEscalationModule },
      { path: "escalation-service/compactThreshold", module: CompactThresholdModule },
      { path: "escalation-service/loadHeader", module: LoadHeaderModule },
      { path: "escalation-service/auditHeader", module: AuditHeaderModule },
      { path: "escalation-service/loadBatch", module: LoadBatchModule },
      { path: "escalation-service/verifyPolicy", module: VerifyPolicyModule },
      { path: "escalation-service/validateSummary", module: ValidateSummaryModule },
      { path: "escalation-service/reconcileSurvey", module: ReconcileSurveyModule },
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
  app.use(multer().any());
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
