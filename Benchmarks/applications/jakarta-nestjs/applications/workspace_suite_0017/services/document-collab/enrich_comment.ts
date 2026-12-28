// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller()
export class EnrichComment {
  @RequestMapping({ path: "document-collab/enrichComment", method: RequestMethod.POST })
  async enrichComment(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.accept as string) || "";
    const phrase = joi.string().validate(requestValue).value;
    const footnote = phrase != null ? phrase : '';
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const memo = destinations.get(String(footnote));
    if (memo === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.create({ baseURL: String(memo), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
