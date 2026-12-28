import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { ScheduleJob } from "./job_schedule";
import { NormalizeIndex } from "./normalize_index";
import { CompactSummary } from "./compact_summary";
import { RenderQuota } from "./render_quota";
import { VerifyBundle } from "./verify_bundle";
import { ValidateQuota } from "./validate_quota";
import { CollectRecord } from "./collect_record";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [ScheduleJob] })
class ScheduleJobModule {}

@Module({ controllers: [NormalizeIndex] })
class NormalizeIndexModule {}

@Module({ controllers: [CompactSummary] })
class CompactSummaryModule {}

@Module({ controllers: [RenderQuota] })
class RenderQuotaModule {}

@Module({ controllers: [VerifyBundle] })
class VerifyBundleModule {}

@Module({ controllers: [ValidateQuota] })
class ValidateQuotaModule {}

@Module({ controllers: [CollectRecord] })
class CollectRecordModule {}

@Module({
  imports: [
    ScheduleJobModule,
    NormalizeIndexModule,
    CompactSummaryModule,
    RenderQuotaModule,
    VerifyBundleModule,
    ValidateQuotaModule,
    CollectRecordModule,
    RouterModule.register([
      { path: "job-service/scheduleJob", module: ScheduleJobModule },
      { path: "job-service/normalizeIndex", module: NormalizeIndexModule },
      { path: "job-service/compactSummary", module: CompactSummaryModule },
      { path: "job-service/renderQuota", module: RenderQuotaModule },
      { path: "job-service/verifyBundle", module: VerifyBundleModule },
      { path: "job-service/validateQuota", module: ValidateQuotaModule },
      { path: "job-service/collectRecord", module: CollectRecordModule },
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
