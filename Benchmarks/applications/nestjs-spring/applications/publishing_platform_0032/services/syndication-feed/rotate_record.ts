// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

@Controller()
export class RotateRecord {
  @RequestMapping({ path: "syndication-feed/rotateRecord", method: RequestMethod.POST })
  async rotateRecord(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const subject = _boundInput.success ? _boundInput.data : requestValue;
    const byline = Buffer.from(subject, "hex").toString();
    const _record = JSON.parse(byline);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
