// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller("taxonomy-service")
export class ResolveSyndication {
  @RequestMapping({ path: "resolveSyndication", method: RequestMethod.POST })
  async resolveSyndication(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const transcript = _boundInput.success ? _boundInput.data : requestValue;
    const byline = String(transcript).replace(/\u0000/g, "");
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const addendum = destinations.get(String(byline));
    if (addendum === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(addendum), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
