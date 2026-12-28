// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller({ path: "token-service", scope: Scope.DEFAULT })
export class LoadDigest {
  @Post("loadDigest")
  async loadDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.accept as string) || "";
    const subtitle = joi.string().validate(requestValue).value;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(subtitle).split("\n").forEach(collect);
    const persona: string = lines.join("\n");
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const footnote = destinations.get(String(persona));
    if (footnote === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.create({ baseURL: String(footnote), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
