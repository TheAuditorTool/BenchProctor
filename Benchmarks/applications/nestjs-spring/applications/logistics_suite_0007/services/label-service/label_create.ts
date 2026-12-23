// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller("label-service")
export class CreateLabel {
  @RequestMapping({ path: "createLabel", method: RequestMethod.POST })
  async createLabel(@Req() req: Request): Promise<unknown> {
    const footnote = (req.query.id as string) || "";
    const _raw = footnote;
    const consignment = (_raw && _raw.length > 0) ? _raw : 'default';
    await fetch("http://carrier-gateway:8080/DispatchCarrier", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: consignment})});
    return { created: true };
  }
}
