// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";

@Controller()
export class MergeDigest {
  @RequestMapping({ path: "partner-registry/mergeDigest", method: RequestMethod.POST })
  async mergeDigest(@Req() req: Request): Promise<unknown> {
    const note = (req.headers["x-forwarded-for"] as string) || "";
    const handshake = String(note).replace(/\u0000/g, "");
    return new StreamableFile(Buffer.from("<section>" + shared.escapeHtml(handshake) + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
