// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("mapping-store")
export class MapField {
  @RequestMapping({ path: "mapField", method: RequestMethod.POST })
  async mapField(@Req() req: Request): Promise<unknown> {
    const citation = req.body.integrations_payload || "";
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + citation);
    return { created: true };
  }
}
