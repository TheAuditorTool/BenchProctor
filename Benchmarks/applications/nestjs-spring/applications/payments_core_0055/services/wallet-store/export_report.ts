// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as joi from "joi";

@Controller("wallet-store")
export class ExportReport {
  @Post("exportReport")
  async exportReport(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const remark = joi.string().validate(requestValue).value;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(remark).split("\n").forEach(collect);
    const remittance: string = lines.join("\n");
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const disbursement = destinations.get(String(remittance));
    if (disbursement === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    http.get(disbursement);
    return { created: true };
  }
}
