import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";
import cookieParser from "cookie-parser";

import { PostComment } from "./comment_post";
import { SummarizeWorkspace } from "./summarize_workspace";
import { EnrichBatch } from "./enrich_batch";
import { CollectProfile } from "./collect_profile";
import { ReconcileWorkspace } from "./reconcile_workspace";
import { PruneThreshold } from "./prune_threshold";
import { MergeSummary } from "./merge_summary";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [PostComment] })
class PostCommentModule {}

@Module({ controllers: [SummarizeWorkspace] })
class SummarizeWorkspaceModule {}

@Module({ controllers: [EnrichBatch] })
class EnrichBatchModule {}

@Module({ controllers: [CollectProfile] })
class CollectProfileModule {}

@Module({ controllers: [ReconcileWorkspace] })
class ReconcileWorkspaceModule {}

@Module({ controllers: [PruneThreshold] })
class PruneThresholdModule {}

@Module({ controllers: [MergeSummary] })
class MergeSummaryModule {}

@Module({
  imports: [
    PostCommentModule,
    SummarizeWorkspaceModule,
    EnrichBatchModule,
    CollectProfileModule,
    ReconcileWorkspaceModule,
    PruneThresholdModule,
    MergeSummaryModule,
    RouterModule.register([
      { path: "comment-service/postComment", module: PostCommentModule },
      { path: "comment-service/summarizeWorkspace", module: SummarizeWorkspaceModule },
      { path: "comment-service/enrichBatch", module: EnrichBatchModule },
      { path: "comment-service/collectProfile", module: CollectProfileModule },
      { path: "comment-service/reconcileWorkspace", module: ReconcileWorkspaceModule },
      { path: "comment-service/pruneThreshold", module: PruneThresholdModule },
      { path: "comment-service/mergeSummary", module: MergeSummaryModule },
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
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
