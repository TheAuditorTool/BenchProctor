import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import express from "express";

import { IssueRefund } from "./refund_issue";
import { ExportSnapshot } from "./export_snapshot";
import { MergeCheckpoint } from "./merge_checkpoint";
import { MergeDunning } from "./merge_dunning";
import { FetchBundle } from "./fetch_bundle";
import { ResolveConfig } from "./resolve_config";
import { FetchRecord } from "./fetch_record";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [IssueRefund] })
class IssueRefundModule {}

@Module({ controllers: [ExportSnapshot] })
class ExportSnapshotModule {}

@Module({ controllers: [MergeCheckpoint] })
class MergeCheckpointModule {}

@Module({ controllers: [MergeDunning] })
class MergeDunningModule {}

@Module({ controllers: [FetchBundle] })
class FetchBundleModule {}

@Module({ controllers: [ResolveConfig] })
class ResolveConfigModule {}

@Module({ controllers: [FetchRecord] })
class FetchRecordModule {}

@Module({
  imports: [
    IssueRefundModule,
    ExportSnapshotModule,
    MergeCheckpointModule,
    MergeDunningModule,
    FetchBundleModule,
    ResolveConfigModule,
    FetchRecordModule,
    RouterModule.register([
      { path: "refund-service/issueRefund", module: IssueRefundModule },
      { path: "refund-service/exportSnapshot", module: ExportSnapshotModule },
      { path: "refund-service/mergeCheckpoint", module: MergeCheckpointModule },
      { path: "refund-service/mergeDunning", module: MergeDunningModule },
      { path: "refund-service/fetchBundle", module: FetchBundleModule },
      { path: "refund-service/resolveConfig", module: ResolveConfigModule },
      { path: "refund-service/fetchRecord", module: FetchRecordModule },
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
