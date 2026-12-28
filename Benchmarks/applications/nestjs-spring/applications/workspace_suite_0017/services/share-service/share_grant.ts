// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class GrantShare {
  @RequestMapping({ path: "share-service/grantShare", method: RequestMethod.POST })
  async grantShare(@Req() req: Request): Promise<unknown> {
    const phrase = (req.headers["x-custom-header"] as string) || "";
    const [footnote] = String(phrase).split(',');
    await fetch("http://document-collab:8080/EditDocument", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: footnote})});
    return { created: true };
  }
}
