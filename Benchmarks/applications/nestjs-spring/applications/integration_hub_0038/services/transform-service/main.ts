import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { TransformPayload } from "./payload_transform";
import { CompactBundle } from "./compact_bundle";
import { ReconcileHeader } from "./reconcile_header";
import { ArchiveProfile } from "./archive_profile";
import { ExportConfig } from "./export_config";
import { BuildProfile } from "./build_profile";
import { NormalizeSchedule } from "./normalize_schedule";
import { BuildIndex } from "./build_index";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [TransformPayload] })
class TransformPayloadModule {}

@Module({ controllers: [CompactBundle] })
class CompactBundleModule {}

@Module({ controllers: [ReconcileHeader] })
class ReconcileHeaderModule {}

@Module({ controllers: [ArchiveProfile] })
class ArchiveProfileModule {}

@Module({ controllers: [ExportConfig] })
class ExportConfigModule {}

@Module({ controllers: [BuildProfile] })
class BuildProfileModule {}

@Module({ controllers: [NormalizeSchedule] })
class NormalizeScheduleModule {}

@Module({ controllers: [BuildIndex] })
class BuildIndexModule {}

@Module({
  imports: [
    TransformPayloadModule,
    CompactBundleModule,
    ReconcileHeaderModule,
    ArchiveProfileModule,
    ExportConfigModule,
    BuildProfileModule,
    NormalizeScheduleModule,
    BuildIndexModule,
    RouterModule.register([
      { path: "transform-service/transformPayload", module: TransformPayloadModule },
      { path: "transform-service/compactBundle", module: CompactBundleModule },
      { path: "transform-service/reconcileHeader", module: ReconcileHeaderModule },
      { path: "transform-service/archiveProfile", module: ArchiveProfileModule },
      { path: "transform-service/exportConfig", module: ExportConfigModule },
      { path: "transform-service/buildProfile", module: BuildProfileModule },
      { path: "transform-service/normalizeSchedule", module: NormalizeScheduleModule },
      { path: "transform-service/buildIndex", module: BuildIndexModule },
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
