import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { PullSupplierFeed } from "./supplier_feed";
import { RenderReservation } from "./render_reservation";
import { RotateBatch } from "./rotate_batch";
import { ValidateDigest } from "./validate_digest";
import { AnnotateIndex } from "./annotate_index";
import { ReconcileConfig } from "./reconcile_config";
import { ExportHeader } from "./export_header";
import { AnnotateLedger } from "./annotate_ledger";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [PullSupplierFeed] })
class PullSupplierFeedModule {}

@Module({ controllers: [RenderReservation] })
class RenderReservationModule {}

@Module({ controllers: [RotateBatch] })
class RotateBatchModule {}

@Module({ controllers: [ValidateDigest] })
class ValidateDigestModule {}

@Module({ controllers: [AnnotateIndex] })
class AnnotateIndexModule {}

@Module({ controllers: [ReconcileConfig] })
class ReconcileConfigModule {}

@Module({ controllers: [ExportHeader] })
class ExportHeaderModule {}

@Module({ controllers: [AnnotateLedger] })
class AnnotateLedgerModule {}

@Module({
  imports: [
    PullSupplierFeedModule,
    RenderReservationModule,
    RotateBatchModule,
    ValidateDigestModule,
    AnnotateIndexModule,
    ReconcileConfigModule,
    ExportHeaderModule,
    AnnotateLedgerModule,
    RouterModule.register([
      { path: "supplier-feed/pullSupplierFeed", module: PullSupplierFeedModule },
      { path: "supplier-feed/renderReservation", module: RenderReservationModule },
      { path: "supplier-feed/rotateBatch", module: RotateBatchModule },
      { path: "supplier-feed/validateDigest", module: ValidateDigestModule },
      { path: "supplier-feed/annotateIndex", module: AnnotateIndexModule },
      { path: "supplier-feed/reconcileConfig", module: ReconcileConfigModule },
      { path: "supplier-feed/exportHeader", module: ExportHeaderModule },
      { path: "supplier-feed/annotateLedger", module: AnnotateLedgerModule },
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
