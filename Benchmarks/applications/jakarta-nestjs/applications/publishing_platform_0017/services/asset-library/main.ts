import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { AttachAsset } from "./asset_attach";
import { LoadRecord } from "./load_record";
import { CompactConfig } from "./compact_config";
import { ArchiveSyndication } from "./archive_syndication";
import { PublishRecord } from "./publish_record";
import { SummarizeArticle } from "./summarize_article";
import { FormatDigest } from "./format_digest";
import { ExportConfig } from "./export_config";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [AttachAsset] })
class AttachAssetModule {}

@Module({ controllers: [LoadRecord] })
class LoadRecordModule {}

@Module({ controllers: [CompactConfig] })
class CompactConfigModule {}

@Module({ controllers: [ArchiveSyndication] })
class ArchiveSyndicationModule {}

@Module({ controllers: [PublishRecord] })
class PublishRecordModule {}

@Module({ controllers: [SummarizeArticle] })
class SummarizeArticleModule {}

@Module({ controllers: [FormatDigest] })
class FormatDigestModule {}

@Module({ controllers: [ExportConfig] })
class ExportConfigModule {}

@Module({
  imports: [
    AttachAssetModule,
    LoadRecordModule,
    CompactConfigModule,
    ArchiveSyndicationModule,
    PublishRecordModule,
    SummarizeArticleModule,
    FormatDigestModule,
    ExportConfigModule,
    RouterModule.register([
      { path: "asset-library/attachAsset", module: AttachAssetModule },
      { path: "asset-library/loadRecord", module: LoadRecordModule },
      { path: "asset-library/compactConfig", module: CompactConfigModule },
      { path: "asset-library/archiveSyndication", module: ArchiveSyndicationModule },
      { path: "asset-library/publishRecord", module: PublishRecordModule },
      { path: "asset-library/summarizeArticle", module: SummarizeArticleModule },
      { path: "asset-library/formatDigest", module: FormatDigestModule },
      { path: "asset-library/exportConfig", module: ExportConfigModule },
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
