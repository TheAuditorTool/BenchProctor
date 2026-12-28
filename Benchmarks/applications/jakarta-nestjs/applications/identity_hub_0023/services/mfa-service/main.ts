import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import express from "express";
import multer from "multer";

import { VerifyMfa } from "./mfa_verify";
import { ValidateConfig } from "./validate_config";
import { MergeSession } from "./merge_session";
import { NormalizeDevice } from "./normalize_device";
import { ResolveDevice } from "./resolve_device";
import { VerifySummary } from "./verify_summary";
import { AnnotateSnapshot } from "./annotate_snapshot";
import { VerifyToken } from "./verify_token";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [VerifyMfa] })
class VerifyMfaModule {}

@Module({ controllers: [ValidateConfig] })
class ValidateConfigModule {}

@Module({ controllers: [MergeSession] })
class MergeSessionModule {}

@Module({ controllers: [NormalizeDevice] })
class NormalizeDeviceModule {}

@Module({ controllers: [ResolveDevice] })
class ResolveDeviceModule {}

@Module({ controllers: [VerifySummary] })
class VerifySummaryModule {}

@Module({ controllers: [AnnotateSnapshot] })
class AnnotateSnapshotModule {}

@Module({ controllers: [VerifyToken] })
class VerifyTokenModule {}

@Module({
  imports: [
    VerifyMfaModule,
    ValidateConfigModule,
    MergeSessionModule,
    NormalizeDeviceModule,
    ResolveDeviceModule,
    VerifySummaryModule,
    AnnotateSnapshotModule,
    VerifyTokenModule,
    RouterModule.register([
      { path: "mfa-service/verifyMfa", module: VerifyMfaModule },
      { path: "mfa-service/validateConfig", module: ValidateConfigModule },
      { path: "mfa-service/mergeSession", module: MergeSessionModule },
      { path: "mfa-service/normalizeDevice", module: NormalizeDeviceModule },
      { path: "mfa-service/resolveDevice", module: ResolveDeviceModule },
      { path: "mfa-service/verifySummary", module: VerifySummaryModule },
      { path: "mfa-service/annotateSnapshot", module: AnnotateSnapshotModule },
      { path: "mfa-service/verifyToken", module: VerifyTokenModule },
    ]),
  ],
  controllers: [HealthController],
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
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
