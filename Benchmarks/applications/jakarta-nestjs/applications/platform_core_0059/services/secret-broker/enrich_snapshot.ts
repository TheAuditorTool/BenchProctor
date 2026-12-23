// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import * as joi from "joi";
import axios from "axios";

@Controller("secret-broker")
export class EnrichSnapshot {
  @RequestMapping({ path: "enrichSnapshot", method: RequestMethod.POST })
  async enrichSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const summary = joi.string().validate(requestValue).value;
    const handshake = nodeUtil.format("%s", summary);
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const persona = destinations.get(String(handshake));
    if (persona === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    const outbound = { method: "get", url: String(persona), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
