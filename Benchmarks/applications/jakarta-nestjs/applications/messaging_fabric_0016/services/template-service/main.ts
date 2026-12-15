import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import session from "express-session";

import { ComposeTemplate } from "./template_compose";
import { FormatDelivery } from "./format_delivery";
import { ReconcileDelivery } from "./reconcile_delivery";
import { ReconcileHeader } from "./reconcile_header";
import { PruneReceipt } from "./prune_receipt";
import { ValidateBatch } from "./validate_batch";
import { VerifyIndex } from "./verify_index";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [ComposeTemplate] })
class ComposeTemplateModule {}

@Module({ controllers: [FormatDelivery] })
class FormatDeliveryModule {}

@Module({ controllers: [ReconcileDelivery] })
class ReconcileDeliveryModule {}

@Module({ controllers: [ReconcileHeader] })
class ReconcileHeaderModule {}

@Module({ controllers: [PruneReceipt] })
class PruneReceiptModule {}

@Module({ controllers: [ValidateBatch] })
class ValidateBatchModule {}

@Module({ controllers: [VerifyIndex] })
class VerifyIndexModule {}

@Module({
  imports: [
    ComposeTemplateModule,
    FormatDeliveryModule,
    ReconcileDeliveryModule,
    ReconcileHeaderModule,
    PruneReceiptModule,
    ValidateBatchModule,
    VerifyIndexModule,
    RouterModule.register([
      { path: "template-service/composeTemplate", module: ComposeTemplateModule },
      { path: "template-service/formatDelivery", module: FormatDeliveryModule },
      { path: "template-service/reconcileDelivery", module: ReconcileDeliveryModule },
      { path: "template-service/reconcileHeader", module: ReconcileHeaderModule },
      { path: "template-service/pruneReceipt", module: PruneReceiptModule },
      { path: "template-service/validateBatch", module: ValidateBatchModule },
      { path: "template-service/verifyIndex", module: VerifyIndexModule },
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
