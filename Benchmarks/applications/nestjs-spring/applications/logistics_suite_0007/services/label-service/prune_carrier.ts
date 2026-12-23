// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as path from "path";

@Controller("label-service")
export class PruneCarrier {
  @RequestMapping({ path: "pruneCarrier", method: RequestMethod.POST })
  async pruneCarrier(@Req() req: Request): Promise<unknown> {
    const footnote = process.env.SHIPPING_INPUT_0007 || "";
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(footnote) });
    const consignment = options.value;
    const parcel = path.resolve("/var/app/data", consignment);
    if (!parcel.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    const fileContent = fs.readFileSync(parcel, "utf8");
    return fileContent;
  }
}
