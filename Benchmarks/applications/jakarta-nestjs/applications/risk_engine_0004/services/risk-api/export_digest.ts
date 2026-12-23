// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";

@Controller()
export class ExportDigest {
  @RequestMapping({ path: "risk-api/exportDigest", method: RequestMethod.POST })
  async exportDigest(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const subtitle = joi.string().validate(requestValue).value;
    const transform = (v: string): string => v.trim();
    const grievance: string = transform(subtitle);
    const verdict = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(grievance));
    await fetch(String(verdict), { redirect: "manual" });
    return { created: true };
  }
}
