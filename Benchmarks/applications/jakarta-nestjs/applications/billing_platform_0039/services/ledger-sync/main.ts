import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import express from "express";
import multer from "multer";

import { PostLedgerEntry } from "./ledger_post";
import { FetchProfile } from "./fetch_profile";
import { VerifyConfig } from "./verify_config";
import { ValidateProfile } from "./validate_profile";
import { NormalizeBundle } from "./normalize_bundle";
import { EnrichSummary } from "./enrich_summary";
import { VerifyBundle } from "./verify_bundle";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [PostLedgerEntry] })
class PostLedgerEntryModule {}

@Module({ controllers: [FetchProfile] })
class FetchProfileModule {}

@Module({ controllers: [VerifyConfig] })
class VerifyConfigModule {}

@Module({ controllers: [ValidateProfile] })
class ValidateProfileModule {}

@Module({ controllers: [NormalizeBundle] })
class NormalizeBundleModule {}

@Module({ controllers: [EnrichSummary] })
class EnrichSummaryModule {}

@Module({ controllers: [VerifyBundle] })
class VerifyBundleModule {}

@Module({
  imports: [
    PostLedgerEntryModule,
    FetchProfileModule,
    VerifyConfigModule,
    ValidateProfileModule,
    NormalizeBundleModule,
    EnrichSummaryModule,
    VerifyBundleModule,
    RouterModule.register([
      { path: "ledger-sync/postLedgerEntry", module: PostLedgerEntryModule },
      { path: "ledger-sync/fetchProfile", module: FetchProfileModule },
      { path: "ledger-sync/verifyConfig", module: VerifyConfigModule },
      { path: "ledger-sync/validateProfile", module: ValidateProfileModule },
      { path: "ledger-sync/normalizeBundle", module: NormalizeBundleModule },
      { path: "ledger-sync/enrichSummary", module: EnrichSummaryModule },
      { path: "ledger-sync/verifyBundle", module: VerifyBundleModule },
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
