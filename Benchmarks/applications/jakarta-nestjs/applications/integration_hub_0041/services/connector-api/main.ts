import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import cookieParser from "cookie-parser";

import { InvokeConnector } from "./connector_invoke";
import { LoadProfile } from "./load_profile";
import { ResolveMapping } from "./resolve_mapping";
import { SummarizeManifest } from "./summarize_manifest";
import { RenderCheckpoint } from "./render_checkpoint";
import { ValidatePolicy } from "./validate_policy";
import { BuildSchedule } from "./build_schedule";
import { RotateSummary } from "./rotate_summary";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [InvokeConnector] })
class InvokeConnectorModule {}

@Module({ controllers: [LoadProfile] })
class LoadProfileModule {}

@Module({ controllers: [ResolveMapping] })
class ResolveMappingModule {}

@Module({ controllers: [SummarizeManifest] })
class SummarizeManifestModule {}

@Module({ controllers: [RenderCheckpoint] })
class RenderCheckpointModule {}

@Module({ controllers: [ValidatePolicy] })
class ValidatePolicyModule {}

@Module({ controllers: [BuildSchedule] })
class BuildScheduleModule {}

@Module({ controllers: [RotateSummary] })
class RotateSummaryModule {}

@Module({
  imports: [
    InvokeConnectorModule,
    LoadProfileModule,
    ResolveMappingModule,
    SummarizeManifestModule,
    RenderCheckpointModule,
    ValidatePolicyModule,
    BuildScheduleModule,
    RotateSummaryModule,
    RouterModule.register([
      { path: "connector-api/invokeConnector", module: InvokeConnectorModule },
      { path: "connector-api/loadProfile", module: LoadProfileModule },
      { path: "connector-api/resolveMapping", module: ResolveMappingModule },
      { path: "connector-api/summarizeManifest", module: SummarizeManifestModule },
      { path: "connector-api/renderCheckpoint", module: RenderCheckpointModule },
      { path: "connector-api/validatePolicy", module: ValidatePolicyModule },
      { path: "connector-api/buildSchedule", module: BuildScheduleModule },
      { path: "connector-api/rotateSummary", module: RotateSummaryModule },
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
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
