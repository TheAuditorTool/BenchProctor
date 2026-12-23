// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";

@Controller("document-api")
export class CollectReceipt {
  @RequestMapping({ path: "collectReceipt", method: RequestMethod.POST })
  async collectReceipt(@Req() req: Request): Promise<unknown> {
    const phrase = (req.body as string) || "";
    const dossier = Buffer.from(phrase, "base64").toString();
    return shared.escapeHtml(dossier);
  }
}
