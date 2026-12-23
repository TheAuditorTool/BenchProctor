// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as zod from "zod";

@Controller("macro-service")
export class ReconcileIndex {
  @RequestMapping({ path: "reconcileIndex", method: RequestMethod.POST })
  async reconcileIndex(@Req() req: Request): Promise<unknown> {
    const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
    const _boundInput = zod.z.string().safeParse(requestValue);
    const passage = _boundInput.success ? _boundInput.data : requestValue;
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return isoDompurify.sanitize(String(captionParam)); }
    const [inquiry] = String(passage).split(',');
    const grievance = isoDompurify.sanitize(String(inquiry));
    return new StreamableFile(Buffer.from("<section>" + grievance + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
