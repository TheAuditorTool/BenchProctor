import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { HoldReservation } from "./reservation_hold";
import { NormalizeWindow } from "./normalize_window";
import { ValidateSummary } from "./validate_summary";
import { AuditDigest } from "./audit_digest";
import { EnrichThreshold } from "./enrich_threshold";
import { RotateStock } from "./rotate_stock";
import { ArchiveSupplier } from "./archive_supplier";
import { AnnotateThreshold } from "./annotate_threshold";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [HoldReservation] })
class HoldReservationModule {}

@Module({ controllers: [NormalizeWindow] })
class NormalizeWindowModule {}

@Module({ controllers: [ValidateSummary] })
class ValidateSummaryModule {}

@Module({ controllers: [AuditDigest] })
class AuditDigestModule {}

@Module({ controllers: [EnrichThreshold] })
class EnrichThresholdModule {}

@Module({ controllers: [RotateStock] })
class RotateStockModule {}

@Module({ controllers: [ArchiveSupplier] })
class ArchiveSupplierModule {}

@Module({ controllers: [AnnotateThreshold] })
class AnnotateThresholdModule {}

@Module({
  imports: [
    HoldReservationModule,
    NormalizeWindowModule,
    ValidateSummaryModule,
    AuditDigestModule,
    EnrichThresholdModule,
    RotateStockModule,
    ArchiveSupplierModule,
    AnnotateThresholdModule,
    RouterModule.register([
      { path: "reservation-service/holdReservation", module: HoldReservationModule },
      { path: "reservation-service/normalizeWindow", module: NormalizeWindowModule },
      { path: "reservation-service/validateSummary", module: ValidateSummaryModule },
      { path: "reservation-service/auditDigest", module: AuditDigestModule },
      { path: "reservation-service/enrichThreshold", module: EnrichThresholdModule },
      { path: "reservation-service/rotateStock", module: RotateStockModule },
      { path: "reservation-service/archiveSupplier", module: ArchiveSupplierModule },
      { path: "reservation-service/annotateThreshold", module: AnnotateThresholdModule },
    ]),
  ],
  controllers: [HealthController],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
