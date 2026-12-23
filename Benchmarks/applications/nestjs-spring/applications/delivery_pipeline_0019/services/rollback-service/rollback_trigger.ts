// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller("rollback-service")
export class TriggerRollback {
  @RequestMapping({ path: "triggerRollback", method: RequestMethod.POST })
  async triggerRollback(@Req() req: Request): Promise<unknown> {
    const memo = (req.headers["x-custom-header"] as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(memo).split("\n").forEach(collect);
    const subject: string = lines.join("\n");
    await fetch("http://canary-controller:8080/PromoteCanary", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({delivery_payload: subject})});
    return { created: true };
  }
}
