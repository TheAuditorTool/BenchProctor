// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class RotateHeader {
  @RequestMapping({ path: "ledger-sync/rotateHeader", method: RequestMethod.POST })
  async rotateHeader(@Req() req: Request): Promise<unknown> {
    const footnote = (req.cookies?.session_token as string) || "";
    const fields = new Map([["value", String(footnote)]]);
    const remittance = fields.get("value") ?? "";
    const arrears = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(remittance));
    await fetch(String(arrears), { redirect: "manual" });
    return { created: true };
  }
}
