import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import session from "express-session";

import { DeclareCustoms } from "./customs_declare";
import { CompactCarrier } from "./compact_carrier";
import { CompactReport } from "./compact_report";
import { VerifyBundle } from "./verify_bundle";
import { ArchiveWindow } from "./archive_window";
import { NormalizeShipment } from "./normalize_shipment";
import { FormatIndex } from "./format_index";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [DeclareCustoms] })
class DeclareCustomsModule {}

@Module({ controllers: [CompactCarrier] })
class CompactCarrierModule {}

@Module({ controllers: [CompactReport] })
class CompactReportModule {}

@Module({ controllers: [VerifyBundle] })
class VerifyBundleModule {}

@Module({ controllers: [ArchiveWindow] })
class ArchiveWindowModule {}

@Module({ controllers: [NormalizeShipment] })
class NormalizeShipmentModule {}

@Module({ controllers: [FormatIndex] })
class FormatIndexModule {}

@Module({
  imports: [
    DeclareCustomsModule,
    CompactCarrierModule,
    CompactReportModule,
    VerifyBundleModule,
    ArchiveWindowModule,
    NormalizeShipmentModule,
    FormatIndexModule,
    RouterModule.register([
      { path: "customs-service/declareCustoms", module: DeclareCustomsModule },
      { path: "customs-service/compactCarrier", module: CompactCarrierModule },
      { path: "customs-service/compactReport", module: CompactReportModule },
      { path: "customs-service/verifyBundle", module: VerifyBundleModule },
      { path: "customs-service/archiveWindow", module: ArchiveWindowModule },
      { path: "customs-service/normalizeShipment", module: NormalizeShipmentModule },
      { path: "customs-service/formatIndex", module: FormatIndexModule },
    ]),
  ],
  controllers: [HealthController],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
