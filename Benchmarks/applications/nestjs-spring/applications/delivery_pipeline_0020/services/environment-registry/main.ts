import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { RegisterEnvironment } from "./environment_register";
import { SummarizeArtifact } from "./summarize_artifact";
import { ArchiveSnapshot } from "./archive_snapshot";
import { CompactSummary } from "./compact_summary";
import { ResolveCheckpoint } from "./resolve_checkpoint";
import { RenderLedger } from "./render_ledger";
import { SummarizeManifest } from "./summarize_manifest";
import { LoadLedger } from "./load_ledger";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RegisterEnvironment, SummarizeArtifact, ArchiveSnapshot, CompactSummary, ResolveCheckpoint, RenderLedger, SummarizeManifest, LoadLedger],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
