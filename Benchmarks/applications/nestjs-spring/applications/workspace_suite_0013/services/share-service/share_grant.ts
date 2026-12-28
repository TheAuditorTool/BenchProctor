// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class GrantShare {
  @RequestMapping({ path: "share-service/grantShare", method: RequestMethod.POST })
  async grantShare(@Req() req: Request): Promise<unknown> {
    const notice = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const [memo] = String(notice).split(',');
    await fetch("http://document-collab:8080/EditDocument", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({workspace_payload: memo})});
    return { created: true };
  }
}
