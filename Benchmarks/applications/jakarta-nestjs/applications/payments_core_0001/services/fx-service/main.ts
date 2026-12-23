import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { ConvertFx } from "./fx_convert";
import { RenderThreshold } from "./render_threshold";
import { PublishRoster } from "./publish_roster";
import { AnnotateHeader } from "./annotate_header";
import { EnrichMandate } from "./enrich_mandate";
import { ResolveProfile } from "./resolve_profile";
import { ExportDigest } from "./export_digest";
import { EnrichSnapshot } from "./enrich_snapshot";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [ConvertFx] })
class ConvertFxModule {}

@Module({ controllers: [RenderThreshold] })
class RenderThresholdModule {}

@Module({ controllers: [PublishRoster] })
class PublishRosterModule {}

@Module({ controllers: [AnnotateHeader] })
class AnnotateHeaderModule {}

@Module({ controllers: [EnrichMandate] })
class EnrichMandateModule {}

@Module({ controllers: [ResolveProfile] })
class ResolveProfileModule {}

@Module({ controllers: [ExportDigest] })
class ExportDigestModule {}

@Module({ controllers: [EnrichSnapshot] })
class EnrichSnapshotModule {}

@Module({
  imports: [
    ConvertFxModule,
    RenderThresholdModule,
    PublishRosterModule,
    AnnotateHeaderModule,
    EnrichMandateModule,
    ResolveProfileModule,
    ExportDigestModule,
    EnrichSnapshotModule,
    RouterModule.register([
      { path: "fx-service/convertFx", module: ConvertFxModule },
      { path: "fx-service/renderThreshold", module: RenderThresholdModule },
      { path: "fx-service/publishRoster", module: PublishRosterModule },
      { path: "fx-service/annotateHeader", module: AnnotateHeaderModule },
      { path: "fx-service/enrichMandate", module: EnrichMandateModule },
      { path: "fx-service/resolveProfile", module: ResolveProfileModule },
      { path: "fx-service/exportDigest", module: ExportDigestModule },
      { path: "fx-service/enrichSnapshot", module: EnrichSnapshotModule },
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
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
