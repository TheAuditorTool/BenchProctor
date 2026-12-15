// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller("partner-registry")
export class ValidateDigest {
  @Post("validateDigest")
  async validateDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const synopsis = joi.string().validate(requestValue).value;
    const parts: string[] = [];
    for (const token of String(synopsis).split(',')) { if (token !== '') { parts.push(token); } }
    const handshake: string = parts.join(',');
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const note = destinations.get(String(handshake));
    if (note === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.post(String(note), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
