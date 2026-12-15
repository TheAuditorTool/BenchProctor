import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import session from "express-session";

import { DispatchCarrier } from "./carrier_dispatch";
import { ReconcileSnapshot } from "./reconcile_snapshot";
import { FormatSnapshot } from "./format_snapshot";
import { ResolveIndex } from "./resolve_index";
import { RotateReceipt } from "./rotate_receipt";
import { PruneManifest } from "./prune_manifest";
import { VerifyRecord } from "./verify_record";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [DispatchCarrier] })
class DispatchCarrierModule {}

@Module({ controllers: [ReconcileSnapshot] })
class ReconcileSnapshotModule {}

@Module({ controllers: [FormatSnapshot] })
class FormatSnapshotModule {}

@Module({ controllers: [ResolveIndex] })
class ResolveIndexModule {}

@Module({ controllers: [RotateReceipt] })
class RotateReceiptModule {}

@Module({ controllers: [PruneManifest] })
class PruneManifestModule {}

@Module({ controllers: [VerifyRecord] })
class VerifyRecordModule {}

@Module({
  imports: [
    DispatchCarrierModule,
    ReconcileSnapshotModule,
    FormatSnapshotModule,
    ResolveIndexModule,
    RotateReceiptModule,
    PruneManifestModule,
    VerifyRecordModule,
    RouterModule.register([
      { path: "carrier-gateway/dispatchCarrier", module: DispatchCarrierModule },
      { path: "carrier-gateway/reconcileSnapshot", module: ReconcileSnapshotModule },
      { path: "carrier-gateway/formatSnapshot", module: FormatSnapshotModule },
      { path: "carrier-gateway/resolveIndex", module: ResolveIndexModule },
      { path: "carrier-gateway/rotateReceipt", module: RotateReceiptModule },
      { path: "carrier-gateway/pruneManifest", module: PruneManifestModule },
      { path: "carrier-gateway/verifyRecord", module: VerifyRecordModule },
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
