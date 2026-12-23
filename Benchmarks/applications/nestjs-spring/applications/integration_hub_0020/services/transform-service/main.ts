import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import express from "express";
import multer from "multer";
import cookieParser from "cookie-parser";

import { TransformPayload } from "./payload_transform";
import { NormalizeHeader } from "./normalize_header";
import { RenderPartner } from "./render_partner";
import { RenderPolicy } from "./render_policy";
import { ResolveCheckpoint } from "./resolve_checkpoint";
import { CollectProfile } from "./collect_profile";
import { ResolveProfile } from "./resolve_profile";
import { AnnotateReceipt } from "./annotate_receipt";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [TransformPayload] })
class TransformPayloadModule {}

@Module({ controllers: [NormalizeHeader] })
class NormalizeHeaderModule {}

@Module({ controllers: [RenderPartner] })
class RenderPartnerModule {}

@Module({ controllers: [RenderPolicy] })
class RenderPolicyModule {}

@Module({ controllers: [ResolveCheckpoint] })
class ResolveCheckpointModule {}

@Module({ controllers: [CollectProfile] })
class CollectProfileModule {}

@Module({ controllers: [ResolveProfile] })
class ResolveProfileModule {}

@Module({ controllers: [AnnotateReceipt] })
class AnnotateReceiptModule {}

@Module({
  imports: [
    TransformPayloadModule,
    NormalizeHeaderModule,
    RenderPartnerModule,
    RenderPolicyModule,
    ResolveCheckpointModule,
    CollectProfileModule,
    ResolveProfileModule,
    AnnotateReceiptModule,
    RouterModule.register([
      { path: "transform-service/transformPayload", module: TransformPayloadModule },
      { path: "transform-service/normalizeHeader", module: NormalizeHeaderModule },
      { path: "transform-service/renderPartner", module: RenderPartnerModule },
      { path: "transform-service/renderPolicy", module: RenderPolicyModule },
      { path: "transform-service/resolveCheckpoint", module: ResolveCheckpointModule },
      { path: "transform-service/collectProfile", module: CollectProfileModule },
      { path: "transform-service/resolveProfile", module: ResolveProfileModule },
      { path: "transform-service/annotateReceipt", module: AnnotateReceiptModule },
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
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
