// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller("manifest-builder")
export class BuildManifest {
  @RequestMapping({ path: "buildManifest", method: RequestMethod.POST })
  async buildManifest(@Req() req: Request): Promise<unknown> {
    const phrase = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const [parcel] = String(phrase).split(',');
    await fetch("http://shipping-api:8080/QuoteShipment", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({shipping_payload: parcel})});
    return { created: true };
  }
}
