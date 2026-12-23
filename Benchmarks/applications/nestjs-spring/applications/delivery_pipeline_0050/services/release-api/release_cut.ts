// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller("release-api")
export class CutRelease {
  @RequestMapping({ path: "cutRelease", method: RequestMethod.POST })
  async cutRelease(@Req() req: Request): Promise<unknown> {
    const headline = (req.body?.variables?.input as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(headline).split("\n").forEach(collect);
    const blurb: string = lines.join("\n");
    await fetch("http://approval-gate:8080/RequestApproval", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: blurb})});
    return { created: true };
  }
}
