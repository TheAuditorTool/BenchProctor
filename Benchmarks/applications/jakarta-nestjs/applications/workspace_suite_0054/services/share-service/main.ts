import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import express from "express";

import { GrantShare } from "./share_grant";
import { VerifyHeader } from "./verify_header";
import { FormatComment } from "./format_comment";
import { AnnotateManifest } from "./annotate_manifest";
import { MergeDigest } from "./merge_digest";
import { VerifyProfile } from "./verify_profile";
import { CompactHeader } from "./compact_header";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [GrantShare] })
class GrantShareModule {}

@Module({ controllers: [VerifyHeader] })
class VerifyHeaderModule {}

@Module({ controllers: [FormatComment] })
class FormatCommentModule {}

@Module({ controllers: [AnnotateManifest] })
class AnnotateManifestModule {}

@Module({ controllers: [MergeDigest] })
class MergeDigestModule {}

@Module({ controllers: [VerifyProfile] })
class VerifyProfileModule {}

@Module({ controllers: [CompactHeader] })
class CompactHeaderModule {}

@Module({
  imports: [
    GrantShareModule,
    VerifyHeaderModule,
    FormatCommentModule,
    AnnotateManifestModule,
    MergeDigestModule,
    VerifyProfileModule,
    CompactHeaderModule,
    RouterModule.register([
      { path: "share-service/grantShare", module: GrantShareModule },
      { path: "share-service/verifyHeader", module: VerifyHeaderModule },
      { path: "share-service/formatComment", module: FormatCommentModule },
      { path: "share-service/annotateManifest", module: AnnotateManifestModule },
      { path: "share-service/mergeDigest", module: MergeDigestModule },
      { path: "share-service/verifyProfile", module: VerifyProfileModule },
      { path: "share-service/compactHeader", module: CompactHeaderModule },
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
