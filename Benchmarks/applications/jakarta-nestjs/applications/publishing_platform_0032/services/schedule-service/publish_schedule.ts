// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller({ path: "schedule-service", scope: Scope.DEFAULT })
export class SchedulePublication {
  @Post("schedulePublication")
  async schedulePublication(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.publishing_payload || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const phrase = _boundInput.success ? _boundInput.data : requestValue;
    await axios.create({ baseURL: String(phrase), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
