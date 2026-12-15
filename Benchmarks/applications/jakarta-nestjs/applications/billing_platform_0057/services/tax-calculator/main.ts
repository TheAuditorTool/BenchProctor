import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { ComputeTax } from "./tax_rate";
import { ArchiveCharge } from "./archive_charge";
import { FetchBundle } from "./fetch_bundle";
import { ExportCharge } from "./export_charge";
import { ArchiveDigest } from "./archive_digest";
import { SummarizeCheckpoint } from "./summarize_checkpoint";
import { PruneManifest } from "./prune_manifest";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [ComputeTax] })
class ComputeTaxModule {}

@Module({ controllers: [ArchiveCharge] })
class ArchiveChargeModule {}

@Module({ controllers: [FetchBundle] })
class FetchBundleModule {}

@Module({ controllers: [ExportCharge] })
class ExportChargeModule {}

@Module({ controllers: [ArchiveDigest] })
class ArchiveDigestModule {}

@Module({ controllers: [SummarizeCheckpoint] })
class SummarizeCheckpointModule {}

@Module({ controllers: [PruneManifest] })
class PruneManifestModule {}

@Module({
  imports: [
    ComputeTaxModule,
    ArchiveChargeModule,
    FetchBundleModule,
    ExportChargeModule,
    ArchiveDigestModule,
    SummarizeCheckpointModule,
    PruneManifestModule,
    RouterModule.register([
      { path: "tax-calculator/computeTax", module: ComputeTaxModule },
      { path: "tax-calculator/archiveCharge", module: ArchiveChargeModule },
      { path: "tax-calculator/fetchBundle", module: FetchBundleModule },
      { path: "tax-calculator/exportCharge", module: ExportChargeModule },
      { path: "tax-calculator/archiveDigest", module: ArchiveDigestModule },
      { path: "tax-calculator/summarizeCheckpoint", module: SummarizeCheckpointModule },
      { path: "tax-calculator/pruneManifest", module: PruneManifestModule },
    ]),
  ],
  controllers: [HealthController],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(express.text({ type: ["text/*", "*/xml", "application/xml"] }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
