import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import express from "express";
import cookieParser from "cookie-parser";

import { CreditWallet } from "./wallet_credit";
import { AnnotateDispute } from "./annotate_dispute";
import { NormalizeRoster } from "./normalize_roster";
import { ValidateSummary } from "./validate_summary";
import { NormalizeWallet } from "./normalize_wallet";
import { PruneLedger } from "./prune_ledger";
import { MergeWindow } from "./merge_window";
import { SummarizeLedger } from "./summarize_ledger";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [CreditWallet] })
class CreditWalletModule {}

@Module({ controllers: [AnnotateDispute] })
class AnnotateDisputeModule {}

@Module({ controllers: [NormalizeRoster] })
class NormalizeRosterModule {}

@Module({ controllers: [ValidateSummary] })
class ValidateSummaryModule {}

@Module({ controllers: [NormalizeWallet] })
class NormalizeWalletModule {}

@Module({ controllers: [PruneLedger] })
class PruneLedgerModule {}

@Module({ controllers: [MergeWindow] })
class MergeWindowModule {}

@Module({ controllers: [SummarizeLedger] })
class SummarizeLedgerModule {}

@Module({
  imports: [
    CreditWalletModule,
    AnnotateDisputeModule,
    NormalizeRosterModule,
    ValidateSummaryModule,
    NormalizeWalletModule,
    PruneLedgerModule,
    MergeWindowModule,
    SummarizeLedgerModule,
    RouterModule.register([
      { path: "wallet-store/creditWallet", module: CreditWalletModule },
      { path: "wallet-store/annotateDispute", module: AnnotateDisputeModule },
      { path: "wallet-store/normalizeRoster", module: NormalizeRosterModule },
      { path: "wallet-store/validateSummary", module: ValidateSummaryModule },
      { path: "wallet-store/normalizeWallet", module: NormalizeWalletModule },
      { path: "wallet-store/pruneLedger", module: PruneLedgerModule },
      { path: "wallet-store/mergeWindow", module: MergeWindowModule },
      { path: "wallet-store/summarizeLedger", module: SummarizeLedgerModule },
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
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
