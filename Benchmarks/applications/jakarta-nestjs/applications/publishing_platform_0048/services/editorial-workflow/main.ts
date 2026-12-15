import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import session from "express-session";
import express from "express";
import cookieParser from "cookie-parser";

import { ReviewEditorial } from "./editorial_review";
import { FormatTaxonomy } from "./format_taxonomy";
import { SummarizeArticle } from "./summarize_article";
import { LoadCheckpoint } from "./load_checkpoint";
import { ResolveReport } from "./resolve_report";
import { ResolveRevision } from "./resolve_revision";
import { RenderThreshold } from "./render_threshold";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [ReviewEditorial] })
class ReviewEditorialModule {}

@Module({ controllers: [FormatTaxonomy] })
class FormatTaxonomyModule {}

@Module({ controllers: [SummarizeArticle] })
class SummarizeArticleModule {}

@Module({ controllers: [LoadCheckpoint] })
class LoadCheckpointModule {}

@Module({ controllers: [ResolveReport] })
class ResolveReportModule {}

@Module({ controllers: [ResolveRevision] })
class ResolveRevisionModule {}

@Module({ controllers: [RenderThreshold] })
class RenderThresholdModule {}

@Module({
  imports: [
    ReviewEditorialModule,
    FormatTaxonomyModule,
    SummarizeArticleModule,
    LoadCheckpointModule,
    ResolveReportModule,
    ResolveRevisionModule,
    RenderThresholdModule,
    RouterModule.register([
      { path: "editorial-workflow/reviewEditorial", module: ReviewEditorialModule },
      { path: "editorial-workflow/formatTaxonomy", module: FormatTaxonomyModule },
      { path: "editorial-workflow/summarizeArticle", module: SummarizeArticleModule },
      { path: "editorial-workflow/loadCheckpoint", module: LoadCheckpointModule },
      { path: "editorial-workflow/resolveReport", module: ResolveReportModule },
      { path: "editorial-workflow/resolveRevision", module: ResolveRevisionModule },
      { path: "editorial-workflow/renderThreshold", module: RenderThresholdModule },
    ]),
  ],
  controllers: [HealthController],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
