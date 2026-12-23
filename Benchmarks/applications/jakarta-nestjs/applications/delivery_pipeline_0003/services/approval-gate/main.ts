import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import express from "express";

import { RequestApproval } from "./approval_request";
import { RenderIndex } from "./render_index";
import { SummarizeHeader } from "./summarize_header";
import { ReconcileReceipt } from "./reconcile_receipt";
import { ValidateBatch } from "./validate_batch";
import { PublishCanary } from "./publish_canary";
import { AuditIndex } from "./audit_index";
import { VerifyDigest } from "./verify_digest";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [RequestApproval] })
class RequestApprovalModule {}

@Module({ controllers: [RenderIndex] })
class RenderIndexModule {}

@Module({ controllers: [SummarizeHeader] })
class SummarizeHeaderModule {}

@Module({ controllers: [ReconcileReceipt] })
class ReconcileReceiptModule {}

@Module({ controllers: [ValidateBatch] })
class ValidateBatchModule {}

@Module({ controllers: [PublishCanary] })
class PublishCanaryModule {}

@Module({ controllers: [AuditIndex] })
class AuditIndexModule {}

@Module({ controllers: [VerifyDigest] })
class VerifyDigestModule {}

@Module({
  imports: [
    RequestApprovalModule,
    RenderIndexModule,
    SummarizeHeaderModule,
    ReconcileReceiptModule,
    ValidateBatchModule,
    PublishCanaryModule,
    AuditIndexModule,
    VerifyDigestModule,
    RouterModule.register([
      { path: "approval-gate/requestApproval", module: RequestApprovalModule },
      { path: "approval-gate/renderIndex", module: RenderIndexModule },
      { path: "approval-gate/summarizeHeader", module: SummarizeHeaderModule },
      { path: "approval-gate/reconcileReceipt", module: ReconcileReceiptModule },
      { path: "approval-gate/validateBatch", module: ValidateBatchModule },
      { path: "approval-gate/publishCanary", module: PublishCanaryModule },
      { path: "approval-gate/auditIndex", module: AuditIndexModule },
      { path: "approval-gate/verifyDigest", module: VerifyDigestModule },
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
