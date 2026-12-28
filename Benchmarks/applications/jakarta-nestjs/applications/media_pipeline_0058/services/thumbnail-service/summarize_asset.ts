// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

@Controller()
export class SummarizeAsset {
  @RequestMapping({ path: "thumbnail-service/summarizeAsset", method: RequestMethod.POST })
  async summarizeAsset(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["user-agent"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const memo = _boundInput.success ? _boundInput.data : requestValue;
    const rendition = String(memo).split(/[ \t]+/).join(" ");
    const _record = JSON.parse(rendition);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
