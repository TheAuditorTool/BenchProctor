// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller()
export class VerifyDigest {
  @Post(":id")
  async verifyDigest(@Req() req: Request): Promise<unknown> {
    const blurb = (req.params.id as string) || "";
    const transform = (v: string): string => v.trim();
    const inquiry: string = transform(blurb);
    const destinations = new Map<string, string>([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
    const grievance = destinations.get(String(inquiry));
    if (grievance === undefined) { throw new BadRequestException({error:"unknown destination"}); }
    await axios.head(String(grievance), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
