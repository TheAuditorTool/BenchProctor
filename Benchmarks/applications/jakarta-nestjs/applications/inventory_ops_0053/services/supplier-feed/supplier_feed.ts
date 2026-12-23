// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import * as zod from "zod";

@Controller("supplier-feed")
export class PullSupplierFeed {
  @RequestMapping({ path: "pullSupplierFeed", method: RequestMethod.POST })
  async pullSupplierFeed(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.inventory_payload || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const heading = _boundInput.success ? _boundInput.data : requestValue;
    const restock = isoDompurify.sanitize(String(marked.parse(String(heading))));
    return "<div>" + restock + "</div>";
  }
}
