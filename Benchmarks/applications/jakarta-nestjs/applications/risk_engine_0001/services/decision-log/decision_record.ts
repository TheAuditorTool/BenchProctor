// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller("decision-log")
export class RecordDecision {
  @Post("recordDecision")
  async recordDecision(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.risk_payload || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const notice = _boundInput.success ? _boundInput.data : requestValue;
    await axios.create({ baseURL: String(notice), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
