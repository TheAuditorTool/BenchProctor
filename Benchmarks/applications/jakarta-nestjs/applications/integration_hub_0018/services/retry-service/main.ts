import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import session from "express-session";

import { QueueRetry } from "./retry_queue";
import { CollectWindow } from "./collect_window";
import { FetchSnapshot } from "./fetch_snapshot";
import { EnrichConfig } from "./enrich_config";
import { ResolveProfile } from "./resolve_profile";
import { PruneConnector } from "./prune_connector";
import { LoadReport } from "./load_report";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [QueueRetry] })
class QueueRetryModule {}

@Module({ controllers: [CollectWindow] })
class CollectWindowModule {}

@Module({ controllers: [FetchSnapshot] })
class FetchSnapshotModule {}

@Module({ controllers: [EnrichConfig] })
class EnrichConfigModule {}

@Module({ controllers: [ResolveProfile] })
class ResolveProfileModule {}

@Module({ controllers: [PruneConnector] })
class PruneConnectorModule {}

@Module({ controllers: [LoadReport] })
class LoadReportModule {}

@Module({
  imports: [
    QueueRetryModule,
    CollectWindowModule,
    FetchSnapshotModule,
    EnrichConfigModule,
    ResolveProfileModule,
    PruneConnectorModule,
    LoadReportModule,
    RouterModule.register([
      { path: "retry-service/queueRetry", module: QueueRetryModule },
      { path: "retry-service/collectWindow", module: CollectWindowModule },
      { path: "retry-service/fetchSnapshot", module: FetchSnapshotModule },
      { path: "retry-service/enrichConfig", module: EnrichConfigModule },
      { path: "retry-service/resolveProfile", module: ResolveProfileModule },
      { path: "retry-service/pruneConnector", module: PruneConnectorModule },
      { path: "retry-service/loadReport", module: LoadReportModule },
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
