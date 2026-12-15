// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller("redaction-service")
export class ApplyRedaction {
  @RequestMapping({ path: "applyRedaction", method: RequestMethod.POST })
  async applyRedaction(@Req() req: Request): Promise<unknown> {
    const note = (req.headers["x-custom-header"] as string) || "";
    const [addendum] = String(note).split(',');
    await fetch("http://convert-service:8080/RunConversion", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({documents_payload: addendum})});
    return { created: true };
  }
}
