import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import session from "express-session";
import cookieParser from "cookie-parser";

import { StartCheckout } from "./checkout_session";
import { CollectThreshold } from "./collect_threshold";
import { BuildSchedule } from "./build_schedule";
import { PublishThreshold } from "./publish_threshold";
import { EnrichWindow } from "./enrich_window";
import { CollectManifest } from "./collect_manifest";
import { EnrichRoster } from "./enrich_roster";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [StartCheckout] })
class StartCheckoutModule {}

@Module({ controllers: [CollectThreshold] })
class CollectThresholdModule {}

@Module({ controllers: [BuildSchedule] })
class BuildScheduleModule {}

@Module({ controllers: [PublishThreshold] })
class PublishThresholdModule {}

@Module({ controllers: [EnrichWindow] })
class EnrichWindowModule {}

@Module({ controllers: [CollectManifest] })
class CollectManifestModule {}

@Module({ controllers: [EnrichRoster] })
class EnrichRosterModule {}

@Module({
  imports: [
    StartCheckoutModule,
    CollectThresholdModule,
    BuildScheduleModule,
    PublishThresholdModule,
    EnrichWindowModule,
    CollectManifestModule,
    EnrichRosterModule,
    RouterModule.register([
      { path: "checkout-gateway/startCheckout", module: StartCheckoutModule },
      { path: "checkout-gateway/collectThreshold", module: CollectThresholdModule },
      { path: "checkout-gateway/buildSchedule", module: BuildScheduleModule },
      { path: "checkout-gateway/publishThreshold", module: PublishThresholdModule },
      { path: "checkout-gateway/enrichWindow", module: EnrichWindowModule },
      { path: "checkout-gateway/collectManifest", module: CollectManifestModule },
      { path: "checkout-gateway/enrichRoster", module: EnrichRosterModule },
    ]),
  ],
  controllers: [HealthController],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
