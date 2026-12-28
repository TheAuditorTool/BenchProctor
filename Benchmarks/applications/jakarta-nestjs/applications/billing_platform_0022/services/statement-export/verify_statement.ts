// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller("statement-export")
export class VerifyStatement {
  @RequestMapping({ path: "verifyStatement", method: RequestMethod.POST })
  async verifyStatement(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const memo = joi.string().validate(requestValue).value;
    function normalize(value: string): string { return value.normalize("NFC"); }
    const remittance: string = normalize(memo);
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const arrears = destinations.get(String(remittance));
    if (arrears === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(arrears), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
