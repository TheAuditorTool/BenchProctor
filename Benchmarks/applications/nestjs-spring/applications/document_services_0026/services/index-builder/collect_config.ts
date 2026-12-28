// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import * as joi from "joi";
import axios from "axios";

@Controller()
export class CollectConfig {
  @Post()
  async collectConfig(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const preface = joi.string().validate(requestValue).value;
    const addendum = nodeUtil.format("%s", preface);
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const dossier = destinations.get(String(addendum));
    if (dossier === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(dossier), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
