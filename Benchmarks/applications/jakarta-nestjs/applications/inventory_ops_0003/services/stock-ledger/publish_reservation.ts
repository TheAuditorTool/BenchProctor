// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

@Controller()
export class PublishReservation {
  @RequestMapping({ path: "stock-ledger/publishReservation", method: RequestMethod.POST })
  async publishReservation(@Req() req: Request): Promise<unknown> {
    const notice = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(notice) });
    const restock = options.value;
    const backorder = "/var/app/data/" + path.basename(restock);
    fs.writeFileSync(backorder, "data");
    return { created: true };
  }
}
