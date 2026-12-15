// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller("token-service")
export class NormalizeManifest {
  @RequestMapping({ path: "normalizeManifest", method: RequestMethod.POST })
  async normalizeManifest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.accept as string) || "";
    const citation = joi.string().validate(requestValue).value;
    const persona = (/^([\s\S]*)$/.exec(String(citation)) as RegExpExecArray)[1];
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const preface = destinations.get(String(persona));
    if (preface === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(preface), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
