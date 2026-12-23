// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller("rollback-service")
export class FormatThreshold {
  @RequestMapping({ path: "formatThreshold", method: RequestMethod.POST })
  async formatThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const memo = _boundInput.success ? _boundInput.data : requestValue;
    const subject = String(memo).replace(/\u0000/g, "");
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const summary = destinations.get(String(subject));
    if (summary === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.create({ baseURL: String(summary), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
