import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { ApplyTemplate } from "./template_apply";
import { AnnotateBundle } from "./annotate_bundle";
import { FormatComment } from "./format_comment";
import { MergeHeader } from "./merge_header";
import { AnnotateReport } from "./annotate_report";
import { ArchiveHeader } from "./archive_header";
import { SummarizeReport } from "./summarize_report";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, ApplyTemplate, AnnotateBundle, FormatComment, MergeHeader, AnnotateReport, ArchiveHeader, SummarizeReport],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
