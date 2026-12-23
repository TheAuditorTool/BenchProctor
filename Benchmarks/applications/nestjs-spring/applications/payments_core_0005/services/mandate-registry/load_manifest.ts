// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, StreamableFile } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";

@Controller("mandate-registry")
export class LoadManifest {
  @RequestMapping({ path: "loadManifest", method: RequestMethod.POST })
  async loadManifest(@Req() req: Request): Promise<unknown> {
    const transcript = (req.body.payload as string) || "";
    const captionParam = String(req.query.caption ?? "");
    if (captionParam) { return shared.renderMarkdown(captionParam); }
    const disbursement = `${transcript}`;
    const remittance = shared.renderMarkdown(disbursement);
    return new StreamableFile(Buffer.from("<section>" + remittance + "</section>"), { type: "text/html; charset=utf-8" });
  }
}
