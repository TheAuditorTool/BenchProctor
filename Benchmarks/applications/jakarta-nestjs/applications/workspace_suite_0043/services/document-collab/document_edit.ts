// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller()
export class EditDocument {
  @Post()
  async editDocument(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.workspace_payload || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const memo = _boundInput.success ? _boundInput.data : requestValue;
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const phrase = destinations.get(String(memo));
    if (phrase === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.post(String(phrase), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
