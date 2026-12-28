import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { PlaceOrder } from "./order_submit";
import { CollectPromotion } from "./collect_promotion";
import { FormatDigest } from "./format_digest";
import { RotateRecord } from "./rotate_record";
import { AnnotatePolicy } from "./annotate_policy";
import { FormatLedger } from "./format_ledger";
import { EnrichOrder } from "./enrich_order";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [PlaceOrder] })
class PlaceOrderModule {}

@Module({ controllers: [CollectPromotion] })
class CollectPromotionModule {}

@Module({ controllers: [FormatDigest] })
class FormatDigestModule {}

@Module({ controllers: [RotateRecord] })
class RotateRecordModule {}

@Module({ controllers: [AnnotatePolicy] })
class AnnotatePolicyModule {}

@Module({ controllers: [FormatLedger] })
class FormatLedgerModule {}

@Module({ controllers: [EnrichOrder] })
class EnrichOrderModule {}

@Module({
  imports: [
    PlaceOrderModule,
    CollectPromotionModule,
    FormatDigestModule,
    RotateRecordModule,
    AnnotatePolicyModule,
    FormatLedgerModule,
    EnrichOrderModule,
    RouterModule.register([
      { path: "order-api/placeOrder", module: PlaceOrderModule },
      { path: "order-api/collectPromotion", module: CollectPromotionModule },
      { path: "order-api/formatDigest", module: FormatDigestModule },
      { path: "order-api/rotateRecord", module: RotateRecordModule },
      { path: "order-api/annotatePolicy", module: AnnotatePolicyModule },
      { path: "order-api/formatLedger", module: FormatLedgerModule },
      { path: "order-api/enrichOrder", module: EnrichOrderModule },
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
  app.use(multer().any());
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
