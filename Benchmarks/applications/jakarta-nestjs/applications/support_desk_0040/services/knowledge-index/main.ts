import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import express from "express";

import { SearchKnowledge } from "./knowledge_search";
import { CompactSurvey } from "./compact_survey";
import { MergeSummary } from "./merge_summary";
import { LoadWindow } from "./load_window";
import { LoadReport } from "./load_report";
import { ExportReport } from "./export_report";
import { PublishConfig } from "./publish_config";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [SearchKnowledge] })
class SearchKnowledgeModule {}

@Module({ controllers: [CompactSurvey] })
class CompactSurveyModule {}

@Module({ controllers: [MergeSummary] })
class MergeSummaryModule {}

@Module({ controllers: [LoadWindow] })
class LoadWindowModule {}

@Module({ controllers: [LoadReport] })
class LoadReportModule {}

@Module({ controllers: [ExportReport] })
class ExportReportModule {}

@Module({ controllers: [PublishConfig] })
class PublishConfigModule {}

@Module({
  imports: [
    SearchKnowledgeModule,
    CompactSurveyModule,
    MergeSummaryModule,
    LoadWindowModule,
    LoadReportModule,
    ExportReportModule,
    PublishConfigModule,
    RouterModule.register([
      { path: "knowledge-index/searchKnowledge", module: SearchKnowledgeModule },
      { path: "knowledge-index/compactSurvey", module: CompactSurveyModule },
      { path: "knowledge-index/mergeSummary", module: MergeSummaryModule },
      { path: "knowledge-index/loadWindow", module: LoadWindowModule },
      { path: "knowledge-index/loadReport", module: LoadReportModule },
      { path: "knowledge-index/exportReport", module: ExportReportModule },
      { path: "knowledge-index/publishConfig", module: PublishConfigModule },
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
