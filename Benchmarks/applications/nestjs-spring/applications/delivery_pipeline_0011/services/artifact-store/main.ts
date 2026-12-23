import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { PublishArtifact } from "./artifact_publish";
import { ReconcileSummary } from "./reconcile_summary";
import { SummarizeWindow } from "./summarize_window";
import { ExportRoster } from "./export_roster";
import { VerifyDigest } from "./verify_digest";
import { RenderDigest } from "./render_digest";
import { SummarizeRelease } from "./summarize_release";
import { SummarizeApproval } from "./summarize_approval";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [PublishArtifact] })
class PublishArtifactModule {}

@Module({ controllers: [ReconcileSummary] })
class ReconcileSummaryModule {}

@Module({ controllers: [SummarizeWindow] })
class SummarizeWindowModule {}

@Module({ controllers: [ExportRoster] })
class ExportRosterModule {}

@Module({ controllers: [VerifyDigest] })
class VerifyDigestModule {}

@Module({ controllers: [RenderDigest] })
class RenderDigestModule {}

@Module({ controllers: [SummarizeRelease] })
class SummarizeReleaseModule {}

@Module({ controllers: [SummarizeApproval] })
class SummarizeApprovalModule {}

@Module({
  imports: [
    PublishArtifactModule,
    ReconcileSummaryModule,
    SummarizeWindowModule,
    ExportRosterModule,
    VerifyDigestModule,
    RenderDigestModule,
    SummarizeReleaseModule,
    SummarizeApprovalModule,
    RouterModule.register([
      { path: "artifact-store/publishArtifact", module: PublishArtifactModule },
      { path: "artifact-store/reconcileSummary", module: ReconcileSummaryModule },
      { path: "artifact-store/summarizeWindow", module: SummarizeWindowModule },
      { path: "artifact-store/exportRoster", module: ExportRosterModule },
      { path: "artifact-store/verifyDigest", module: VerifyDigestModule },
      { path: "artifact-store/renderDigest", module: RenderDigestModule },
      { path: "artifact-store/summarizeRelease", module: SummarizeReleaseModule },
      { path: "artifact-store/summarizeApproval", module: SummarizeApprovalModule },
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
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
