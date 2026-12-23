import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import express from "express";

import { ApplyTemplate } from "./template_apply";
import { CollectMembership } from "./collect_membership";
import { FormatSummary } from "./format_summary";
import { RotateProfile } from "./rotate_profile";
import { ResolveCheckpoint } from "./resolve_checkpoint";
import { BuildProfile } from "./build_profile";
import { EnrichThreshold } from "./enrich_threshold";
import { LoadHeader } from "./load_header";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [ApplyTemplate] })
class ApplyTemplateModule {}

@Module({ controllers: [CollectMembership] })
class CollectMembershipModule {}

@Module({ controllers: [FormatSummary] })
class FormatSummaryModule {}

@Module({ controllers: [RotateProfile] })
class RotateProfileModule {}

@Module({ controllers: [ResolveCheckpoint] })
class ResolveCheckpointModule {}

@Module({ controllers: [BuildProfile] })
class BuildProfileModule {}

@Module({ controllers: [EnrichThreshold] })
class EnrichThresholdModule {}

@Module({ controllers: [LoadHeader] })
class LoadHeaderModule {}

@Module({
  imports: [
    ApplyTemplateModule,
    CollectMembershipModule,
    FormatSummaryModule,
    RotateProfileModule,
    ResolveCheckpointModule,
    BuildProfileModule,
    EnrichThresholdModule,
    LoadHeaderModule,
    RouterModule.register([
      { path: "template-store/applyTemplate", module: ApplyTemplateModule },
      { path: "template-store/collectMembership", module: CollectMembershipModule },
      { path: "template-store/formatSummary", module: FormatSummaryModule },
      { path: "template-store/rotateProfile", module: RotateProfileModule },
      { path: "template-store/resolveCheckpoint", module: ResolveCheckpointModule },
      { path: "template-store/buildProfile", module: BuildProfileModule },
      { path: "template-store/enrichThreshold", module: EnrichThresholdModule },
      { path: "template-store/loadHeader", module: LoadHeaderModule },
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
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
