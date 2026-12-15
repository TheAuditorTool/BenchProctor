import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory, RouterModule } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { EvaluateRule } from "./rule_evaluate";
import { AuditDecision } from "./audit_decision";
import { MergeRoster } from "./merge_roster";
import { AnnotateDecision } from "./annotate_decision";
import { FetchConfig } from "./fetch_config";
import { SummarizeDecision } from "./summarize_decision";
import { AuditRule } from "./audit_rule";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({ controllers: [EvaluateRule] })
class EvaluateRuleModule {}

@Module({ controllers: [AuditDecision] })
class AuditDecisionModule {}

@Module({ controllers: [MergeRoster] })
class MergeRosterModule {}

@Module({ controllers: [AnnotateDecision] })
class AnnotateDecisionModule {}

@Module({ controllers: [FetchConfig] })
class FetchConfigModule {}

@Module({ controllers: [SummarizeDecision] })
class SummarizeDecisionModule {}

@Module({ controllers: [AuditRule] })
class AuditRuleModule {}

@Module({
  imports: [
    EvaluateRuleModule,
    AuditDecisionModule,
    MergeRosterModule,
    AnnotateDecisionModule,
    FetchConfigModule,
    SummarizeDecisionModule,
    AuditRuleModule,
    RouterModule.register([
      { path: "rules-service/evaluateRule", module: EvaluateRuleModule },
      { path: "rules-service/auditDecision", module: AuditDecisionModule },
      { path: "rules-service/mergeRoster", module: MergeRosterModule },
      { path: "rules-service/annotateDecision", module: AnnotateDecisionModule },
      { path: "rules-service/fetchConfig", module: FetchConfigModule },
      { path: "rules-service/summarizeDecision", module: SummarizeDecisionModule },
      { path: "rules-service/auditRule", module: AuditRuleModule },
    ]),
  ],
  controllers: [HealthController],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
