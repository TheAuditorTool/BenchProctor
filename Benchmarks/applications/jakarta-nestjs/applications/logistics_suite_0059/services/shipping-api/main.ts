import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import session from "express-session";

import { QuoteShipment } from "./shipment_quote";
import { BuildReport } from "./build_report";
import { RotateSchedule } from "./rotate_schedule";
import { ReconcileBundle } from "./reconcile_bundle";
import { FormatDigest } from "./format_digest";
import { CollectHeader } from "./collect_header";
import { SummarizeBundle } from "./summarize_bundle";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [QuoteShipment] })
class QuoteShipmentModule {}

@Module({ controllers: [BuildReport] })
class BuildReportModule {}

@Module({ controllers: [RotateSchedule] })
class RotateScheduleModule {}

@Module({ controllers: [ReconcileBundle] })
class ReconcileBundleModule {}

@Module({ controllers: [FormatDigest] })
class FormatDigestModule {}

@Module({ controllers: [CollectHeader] })
class CollectHeaderModule {}

@Module({ controllers: [SummarizeBundle] })
class SummarizeBundleModule {}

@Module({
  imports: [
    QuoteShipmentModule,
    BuildReportModule,
    RotateScheduleModule,
    ReconcileBundleModule,
    FormatDigestModule,
    CollectHeaderModule,
    SummarizeBundleModule,
    RouterModule.register([
      { path: "shipping-api/quoteShipment", module: QuoteShipmentModule },
      { path: "shipping-api/buildReport", module: BuildReportModule },
      { path: "shipping-api/rotateSchedule", module: RotateScheduleModule },
      { path: "shipping-api/reconcileBundle", module: ReconcileBundleModule },
      { path: "shipping-api/formatDigest", module: FormatDigestModule },
      { path: "shipping-api/collectHeader", module: CollectHeaderModule },
      { path: "shipping-api/summarizeBundle", module: SummarizeBundleModule },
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
