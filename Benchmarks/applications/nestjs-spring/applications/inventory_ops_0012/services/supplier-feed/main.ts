import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import session from "express-session";
import express from "express";

import { PullSupplierFeed } from "./supplier_feed";
import { AnnotateLedger } from "./annotate_ledger";
import { LoadReservation } from "./load_reservation";
import { NormalizeIndex } from "./normalize_index";
import { SummarizeWindow } from "./summarize_window";
import { PruneThreshold } from "./prune_threshold";
import { ValidateStock } from "./validate_stock";
import { AnnotateBatch } from "./annotate_batch";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [PullSupplierFeed] })
class PullSupplierFeedModule {}

@Module({ controllers: [AnnotateLedger] })
class AnnotateLedgerModule {}

@Module({ controllers: [LoadReservation] })
class LoadReservationModule {}

@Module({ controllers: [NormalizeIndex] })
class NormalizeIndexModule {}

@Module({ controllers: [SummarizeWindow] })
class SummarizeWindowModule {}

@Module({ controllers: [PruneThreshold] })
class PruneThresholdModule {}

@Module({ controllers: [ValidateStock] })
class ValidateStockModule {}

@Module({ controllers: [AnnotateBatch] })
class AnnotateBatchModule {}

@Module({
  imports: [
    PullSupplierFeedModule,
    AnnotateLedgerModule,
    LoadReservationModule,
    NormalizeIndexModule,
    SummarizeWindowModule,
    PruneThresholdModule,
    ValidateStockModule,
    AnnotateBatchModule,
    RouterModule.register([
      { path: "supplier-feed/pullSupplierFeed", module: PullSupplierFeedModule },
      { path: "supplier-feed/annotateLedger", module: AnnotateLedgerModule },
      { path: "supplier-feed/loadReservation", module: LoadReservationModule },
      { path: "supplier-feed/normalizeIndex", module: NormalizeIndexModule },
      { path: "supplier-feed/summarizeWindow", module: SummarizeWindowModule },
      { path: "supplier-feed/pruneThreshold", module: PruneThresholdModule },
      { path: "supplier-feed/validateStock", module: ValidateStockModule },
      { path: "supplier-feed/annotateBatch", module: AnnotateBatchModule },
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
