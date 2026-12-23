// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller()
export class PruneToken {
  @RequestMapping({ path: "device-trust/pruneToken", method: RequestMethod.POST })
  async pruneToken(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.accept as string) || "";
    const subtitle = joi.string().validate(requestValue).value;
    const parts: string[] = [];
    for (const token of String(subtitle).split(',')) { if (token !== '') { parts.push(token); } }
    const persona: string = parts.join(',');
    const excerpt = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(persona));
    await axios.post(String(excerpt), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
