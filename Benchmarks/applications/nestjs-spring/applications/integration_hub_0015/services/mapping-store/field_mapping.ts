// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class MapField {
  @RequestMapping({ path: "mapping-store/mapField", method: RequestMethod.POST })
  async mapField(@Req() req: Request): Promise<unknown> {
    const note = (req.body?.field as string) || "";
    const formText = String(note);
    const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
    if (formData.size > 1048576) { throw new RangeError("payload too large"); }
    const handshake = formData.payload;
    await fetch("http://connector-api:8080/InvokeConnector", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({integrations_payload: handshake})});
    return { created: true };
  }
}
