// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

@Controller()
export class PublishProfile {
  @RequestMapping({ path: "risk-api/publishProfile", method: RequestMethod.POST })
  async publishProfile(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["user-agent"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const subtitle = _boundInput.success ? _boundInput.data : requestValue;
    const grievance = String(subtitle).split(",").map((part) => part.trim()).join(",");
    const _record = JSON.parse(grievance);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
