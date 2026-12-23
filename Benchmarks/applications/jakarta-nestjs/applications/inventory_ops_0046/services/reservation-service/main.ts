import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import { NextFunction, Request, Response } from "express";
import { rateLimit } from "express-rate-limit";
import session from "express-session";
import express from "express";
import cookieParser from "cookie-parser";

import { HoldReservation } from "./reservation_hold";
import { FetchAllocation } from "./fetch_allocation";
import { LoadRoster } from "./load_roster";
import { ArchiveBundle } from "./archive_bundle";
import { LoadReport } from "./load_report";
import { ValidateCheckpoint } from "./validate_checkpoint";
import { RotateProfile } from "./rotate_profile";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [HoldReservation] })
class HoldReservationModule {}

@Module({ controllers: [FetchAllocation] })
class FetchAllocationModule {}

@Module({ controllers: [LoadRoster] })
class LoadRosterModule {}

@Module({ controllers: [ArchiveBundle] })
class ArchiveBundleModule {}

@Module({ controllers: [LoadReport] })
class LoadReportModule {}

@Module({ controllers: [ValidateCheckpoint] })
class ValidateCheckpointModule {}

@Module({ controllers: [RotateProfile] })
class RotateProfileModule {}

@Module({
  imports: [
    HoldReservationModule,
    FetchAllocationModule,
    LoadRosterModule,
    ArchiveBundleModule,
    LoadReportModule,
    ValidateCheckpointModule,
    RotateProfileModule,
    RouterModule.register([
      { path: "reservation-service/holdReservation", module: HoldReservationModule },
      { path: "reservation-service/fetchAllocation", module: FetchAllocationModule },
      { path: "reservation-service/loadRoster", module: LoadRosterModule },
      { path: "reservation-service/archiveBundle", module: ArchiveBundleModule },
      { path: "reservation-service/loadReport", module: LoadReportModule },
      { path: "reservation-service/validateCheckpoint", module: ValidateCheckpointModule },
      { path: "reservation-service/rotateProfile", module: RotateProfileModule },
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
