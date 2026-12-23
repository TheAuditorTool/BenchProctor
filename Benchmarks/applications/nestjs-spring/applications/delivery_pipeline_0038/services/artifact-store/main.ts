import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import multer from "multer";

import { PublishArtifact } from "./artifact_publish";
import { NormalizeReceipt } from "./normalize_receipt";
import { SummarizeRoster } from "./summarize_roster";
import { RotateArtifact } from "./rotate_artifact";
import { LoadLedger } from "./load_ledger";
import { FormatApproval } from "./format_approval";
import { CollectHeader } from "./collect_header";
import { ValidateSchedule } from "./validate_schedule";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [PublishArtifact] })
class PublishArtifactModule {}

@Module({ controllers: [NormalizeReceipt] })
class NormalizeReceiptModule {}

@Module({ controllers: [SummarizeRoster] })
class SummarizeRosterModule {}

@Module({ controllers: [RotateArtifact] })
class RotateArtifactModule {}

@Module({ controllers: [LoadLedger] })
class LoadLedgerModule {}

@Module({ controllers: [FormatApproval] })
class FormatApprovalModule {}

@Module({ controllers: [CollectHeader] })
class CollectHeaderModule {}

@Module({ controllers: [ValidateSchedule] })
class ValidateScheduleModule {}

@Module({
  imports: [
    PublishArtifactModule,
    NormalizeReceiptModule,
    SummarizeRosterModule,
    RotateArtifactModule,
    LoadLedgerModule,
    FormatApprovalModule,
    CollectHeaderModule,
    ValidateScheduleModule,
    RouterModule.register([
      { path: "artifact-store/publishArtifact", module: PublishArtifactModule },
      { path: "artifact-store/normalizeReceipt", module: NormalizeReceiptModule },
      { path: "artifact-store/summarizeRoster", module: SummarizeRosterModule },
      { path: "artifact-store/rotateArtifact", module: RotateArtifactModule },
      { path: "artifact-store/loadLedger", module: LoadLedgerModule },
      { path: "artifact-store/formatApproval", module: FormatApprovalModule },
      { path: "artifact-store/collectHeader", module: CollectHeaderModule },
      { path: "artifact-store/validateSchedule", module: ValidateScheduleModule },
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
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
