import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import session from "express-session";

import { PollTracking } from "./tracking_poll";
import { SummarizeBundle } from "./summarize_bundle";
import { ValidateThreshold } from "./validate_threshold";
import { EnrichHeader } from "./enrich_header";
import { ResolveHeader } from "./resolve_header";
import { EnrichRecord } from "./enrich_record";
import { ResolveConfig } from "./resolve_config";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [PollTracking] })
class PollTrackingModule {}

@Module({ controllers: [SummarizeBundle] })
class SummarizeBundleModule {}

@Module({ controllers: [ValidateThreshold] })
class ValidateThresholdModule {}

@Module({ controllers: [EnrichHeader] })
class EnrichHeaderModule {}

@Module({ controllers: [ResolveHeader] })
class ResolveHeaderModule {}

@Module({ controllers: [EnrichRecord] })
class EnrichRecordModule {}

@Module({ controllers: [ResolveConfig] })
class ResolveConfigModule {}

@Module({
  imports: [
    PollTrackingModule,
    SummarizeBundleModule,
    ValidateThresholdModule,
    EnrichHeaderModule,
    ResolveHeaderModule,
    EnrichRecordModule,
    ResolveConfigModule,
    RouterModule.register([
      { path: "tracking-service/pollTracking", module: PollTrackingModule },
      { path: "tracking-service/summarizeBundle", module: SummarizeBundleModule },
      { path: "tracking-service/validateThreshold", module: ValidateThresholdModule },
      { path: "tracking-service/enrichHeader", module: EnrichHeaderModule },
      { path: "tracking-service/resolveHeader", module: ResolveHeaderModule },
      { path: "tracking-service/enrichRecord", module: EnrichRecordModule },
      { path: "tracking-service/resolveConfig", module: ResolveConfigModule },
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
