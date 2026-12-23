import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import express from "express";
import multer from "multer";

import { RequestSignature } from "./signature_request";
import { FormatRoster } from "./format_roster";
import { NormalizeHeader } from "./normalize_header";
import { ValidateBundle } from "./validate_bundle";
import { EnrichReceipt } from "./enrich_receipt";
import { MergeConversion } from "./merge_conversion";
import { ValidateRoster } from "./validate_roster";
import { MergeAttachment } from "./merge_attachment";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [RequestSignature] })
class RequestSignatureModule {}

@Module({ controllers: [FormatRoster] })
class FormatRosterModule {}

@Module({ controllers: [NormalizeHeader] })
class NormalizeHeaderModule {}

@Module({ controllers: [ValidateBundle] })
class ValidateBundleModule {}

@Module({ controllers: [EnrichReceipt] })
class EnrichReceiptModule {}

@Module({ controllers: [MergeConversion] })
class MergeConversionModule {}

@Module({ controllers: [ValidateRoster] })
class ValidateRosterModule {}

@Module({ controllers: [MergeAttachment] })
class MergeAttachmentModule {}

@Module({
  imports: [
    RequestSignatureModule,
    FormatRosterModule,
    NormalizeHeaderModule,
    ValidateBundleModule,
    EnrichReceiptModule,
    MergeConversionModule,
    ValidateRosterModule,
    MergeAttachmentModule,
    RouterModule.register([
      { path: "signature-service/requestSignature", module: RequestSignatureModule },
      { path: "signature-service/formatRoster", module: FormatRosterModule },
      { path: "signature-service/normalizeHeader", module: NormalizeHeaderModule },
      { path: "signature-service/validateBundle", module: ValidateBundleModule },
      { path: "signature-service/enrichReceipt", module: EnrichReceiptModule },
      { path: "signature-service/mergeConversion", module: MergeConversionModule },
      { path: "signature-service/validateRoster", module: ValidateRosterModule },
      { path: "signature-service/mergeAttachment", module: MergeAttachmentModule },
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
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
