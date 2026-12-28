// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import * as zod from "zod";

@Controller("upload-gateway")
export class CompactAsset {
  @RequestMapping({ path: "compactAsset", method: RequestMethod.POST })
  async compactAsset(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.authorization as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const phrase = _boundInput.success ? _boundInput.data : requestValue;
    const rendition = nodeUtil.format("%s", phrase);
    return "<div>" + rendition + "</div>";
  }
}
