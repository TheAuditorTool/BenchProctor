import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";

import { BuildStatement } from "./statement_build";
import { FormatProfile } from "./format_profile";
import { ArchiveProfile } from "./archive_profile";
import { MergeHeader } from "./merge_header";
import { MergeBundle } from "./merge_bundle";
import { FormatLedger } from "./format_ledger";
import { ValidateDigest } from "./validate_digest";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [BuildStatement] })
class BuildStatementModule {}

@Module({ controllers: [FormatProfile] })
class FormatProfileModule {}

@Module({ controllers: [ArchiveProfile] })
class ArchiveProfileModule {}

@Module({ controllers: [MergeHeader] })
class MergeHeaderModule {}

@Module({ controllers: [MergeBundle] })
class MergeBundleModule {}

@Module({ controllers: [FormatLedger] })
class FormatLedgerModule {}

@Module({ controllers: [ValidateDigest] })
class ValidateDigestModule {}

@Module({
  imports: [
    BuildStatementModule,
    FormatProfileModule,
    ArchiveProfileModule,
    MergeHeaderModule,
    MergeBundleModule,
    FormatLedgerModule,
    ValidateDigestModule,
    RouterModule.register([
      { path: "statement-export/buildStatement", module: BuildStatementModule },
      { path: "statement-export/formatProfile", module: FormatProfileModule },
      { path: "statement-export/archiveProfile", module: ArchiveProfileModule },
      { path: "statement-export/mergeHeader", module: MergeHeaderModule },
      { path: "statement-export/mergeBundle", module: MergeBundleModule },
      { path: "statement-export/formatLedger", module: FormatLedgerModule },
      { path: "statement-export/validateDigest", module: ValidateDigestModule },
    ]),
  ],
  controllers: [HealthController],
})
class AppModule {}

const limiter = rateLimit({ windowMs: 60000, limit: 3000, standardHeaders: "draft-8", legacyHeaders: false });
const sameSite = (req: Request, res: Response, next: NextFunction): void => {
  const foreign = req.get("Sec-Fetch-Site") === "cross-site";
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
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
