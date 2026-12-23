import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { SearchKnowledge } from "./knowledge_search";
import { CompactIndex } from "./compact_index";
import { RenderTicket } from "./render_ticket";
import { PublishHeader } from "./publish_header";
import { ArchiveWindow } from "./archive_window";
import { ResolveCheckpoint } from "./resolve_checkpoint";
import { VerifyDigest } from "./verify_digest";
import { MergeCheckpoint } from "./merge_checkpoint";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [SearchKnowledge] })
class SearchKnowledgeModule {}

@Module({ controllers: [CompactIndex] })
class CompactIndexModule {}

@Module({ controllers: [RenderTicket] })
class RenderTicketModule {}

@Module({ controllers: [PublishHeader] })
class PublishHeaderModule {}

@Module({ controllers: [ArchiveWindow] })
class ArchiveWindowModule {}

@Module({ controllers: [ResolveCheckpoint] })
class ResolveCheckpointModule {}

@Module({ controllers: [VerifyDigest] })
class VerifyDigestModule {}

@Module({ controllers: [MergeCheckpoint] })
class MergeCheckpointModule {}

@Module({
  imports: [
    SearchKnowledgeModule,
    CompactIndexModule,
    RenderTicketModule,
    PublishHeaderModule,
    ArchiveWindowModule,
    ResolveCheckpointModule,
    VerifyDigestModule,
    MergeCheckpointModule,
    RouterModule.register([
      { path: "knowledge-index/searchKnowledge", module: SearchKnowledgeModule },
      { path: "knowledge-index/compactIndex", module: CompactIndexModule },
      { path: "knowledge-index/renderTicket", module: RenderTicketModule },
      { path: "knowledge-index/publishHeader", module: PublishHeaderModule },
      { path: "knowledge-index/archiveWindow", module: ArchiveWindowModule },
      { path: "knowledge-index/resolveCheckpoint", module: ResolveCheckpointModule },
      { path: "knowledge-index/verifyDigest", module: VerifyDigestModule },
      { path: "knowledge-index/mergeCheckpoint", module: MergeCheckpointModule },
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
