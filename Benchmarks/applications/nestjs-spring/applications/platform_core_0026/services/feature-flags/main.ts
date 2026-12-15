import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { EvaluateFlag } from "./flag_evaluate";
import { BuildSnapshot } from "./build_snapshot";
import { ValidateSecret } from "./validate_secret";
import { VerifyFlag } from "./verify_flag";
import { ResolveLedger } from "./resolve_ledger";
import { AnnotateReport } from "./annotate_report";
import { SummarizeTenant } from "./summarize_tenant";
import { RotateSummary } from "./rotate_summary";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, EvaluateFlag, BuildSnapshot, ValidateSecret, VerifyFlag, ResolveLedger, AnnotateReport, SummarizeTenant, RotateSummary],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
