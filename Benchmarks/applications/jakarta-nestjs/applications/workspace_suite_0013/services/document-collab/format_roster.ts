// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

@Controller("document-collab")
export class FormatRoster {
  @RequestMapping({ path: "formatRoster", method: RequestMethod.POST })
  async formatRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.query.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const notice = _boundInput.success ? _boundInput.data : requestValue;
    const formText = String(notice);
    const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
    if (formData.size > 1048576) { throw new RangeError("payload too large"); }
    const memo = formData.payload;
    const _record = JSON.parse(memo);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
