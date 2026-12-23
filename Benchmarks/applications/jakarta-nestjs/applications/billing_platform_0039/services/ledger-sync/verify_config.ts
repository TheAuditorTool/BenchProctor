// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as http from "http";

@Controller()
export class VerifyConfig {
  @Post()
  async verifyConfig(@Req() req: Request): Promise<unknown> {
    const paragraph = (req.body.multipart_field as string) || "";
    const arrears: string = shared.passthrough(paragraph);
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const remittance = destinations.get(String(arrears));
    if (remittance === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    http.get(remittance);
    return { created: true };
  }
}
