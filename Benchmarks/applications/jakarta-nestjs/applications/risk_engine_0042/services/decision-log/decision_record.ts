// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller({ path: "decision-log", scope: Scope.DEFAULT })
export class RecordDecision {
  @Post("recordDecision")
  async recordDecision(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.risk_payload || "";
    const summary = joi.string().validate(requestValue).value;
    await axios.head(String(summary), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
