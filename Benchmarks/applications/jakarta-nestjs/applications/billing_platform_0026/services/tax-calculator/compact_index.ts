// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller({ path: "tax-calculator", scope: Scope.DEFAULT })
export class CompactIndex {
  @Post("compactIndex")
  async compactIndex(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const subtitle = joi.string().validate(requestValue).value;
    const remittance = String(subtitle).split(/[ \t]+/).join(" ");
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const arrears = destinations.get(String(remittance));
    if (arrears === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.create({ baseURL: String(arrears), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
