// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class ApplyRedaction {
  @RequestMapping({ path: "redaction-service/applyRedaction", method: RequestMethod.POST })
  async applyRedaction(@Req() req: Request): Promise<unknown> {
    const note = (req.headers["x-forwarded-for"] as string) || "";
    const dossier = String(note).split(/[ \t]+/).join(" ");
    await fetch("http://archive-store:8080/StoreArchive", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({documents_payload: dossier})});
    return { created: true };
  }
}
