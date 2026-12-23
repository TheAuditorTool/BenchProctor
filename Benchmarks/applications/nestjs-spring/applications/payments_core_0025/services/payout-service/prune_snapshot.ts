// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Res, Scope } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller({ path: "payout-service", scope: Scope.DEFAULT })
export class PruneSnapshot {
  @Post("pruneSnapshot")
  async pruneSnapshot(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const headline = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const ledger = [String(headline), ""].filter((item) => item.length > 0)[0] ?? "";
    fs.createReadStream("/var/app/data/" + ledger).on("error", () => res.status(404).end()).pipe(res); return;
  }
}
