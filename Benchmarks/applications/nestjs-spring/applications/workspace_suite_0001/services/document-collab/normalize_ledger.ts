// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller()
export class NormalizeLedger {
  @Post(":id")
  async normalizeLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const passage = _boundInput.success ? _boundInput.data : requestValue;
    const _raw = passage;
    const heading = (_raw && _raw.length > 0) ? _raw : 'default';
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const blurb = destinations.get(String(heading));
    if (blurb === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.post(String(blurb), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
