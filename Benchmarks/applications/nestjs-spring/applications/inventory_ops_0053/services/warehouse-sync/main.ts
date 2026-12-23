import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import express from "express";
import multer from "multer";

import { SyncWarehouse } from "./warehouse_sync";
import { PruneStock } from "./prune_stock";
import { EnrichSchedule } from "./enrich_schedule";
import { ArchiveBatch } from "./archive_batch";
import { EnrichConfig } from "./enrich_config";
import { PublishReceipt } from "./publish_receipt";
import { EnrichWindow } from "./enrich_window";
import { LoadCheckpoint } from "./load_checkpoint";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [SyncWarehouse] })
class SyncWarehouseModule {}

@Module({ controllers: [PruneStock] })
class PruneStockModule {}

@Module({ controllers: [EnrichSchedule] })
class EnrichScheduleModule {}

@Module({ controllers: [ArchiveBatch] })
class ArchiveBatchModule {}

@Module({ controllers: [EnrichConfig] })
class EnrichConfigModule {}

@Module({ controllers: [PublishReceipt] })
class PublishReceiptModule {}

@Module({ controllers: [EnrichWindow] })
class EnrichWindowModule {}

@Module({ controllers: [LoadCheckpoint] })
class LoadCheckpointModule {}

@Module({
  imports: [
    SyncWarehouseModule,
    PruneStockModule,
    EnrichScheduleModule,
    ArchiveBatchModule,
    EnrichConfigModule,
    PublishReceiptModule,
    EnrichWindowModule,
    LoadCheckpointModule,
    RouterModule.register([
      { path: "warehouse-sync/syncWarehouse", module: SyncWarehouseModule },
      { path: "warehouse-sync/pruneStock", module: PruneStockModule },
      { path: "warehouse-sync/enrichSchedule", module: EnrichScheduleModule },
      { path: "warehouse-sync/archiveBatch", module: ArchiveBatchModule },
      { path: "warehouse-sync/enrichConfig", module: EnrichConfigModule },
      { path: "warehouse-sync/publishReceipt", module: PublishReceiptModule },
      { path: "warehouse-sync/enrichWindow", module: EnrichWindowModule },
      { path: "warehouse-sync/loadCheckpoint", module: LoadCheckpointModule },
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
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
