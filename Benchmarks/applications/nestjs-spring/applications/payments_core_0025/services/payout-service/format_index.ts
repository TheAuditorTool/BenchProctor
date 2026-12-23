// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

@Controller({ path: "payout-service", scope: Scope.DEFAULT })
export class FormatIndex {
  @Post("formatIndex")
  async formatIndex(@Req() req: Request): Promise<unknown> {
    const headline = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const formText = String(headline);
    const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
    if (formData.size > 1048576) { throw new RangeError("payload too large"); }
    const ledger = formData.payload;
    const remittance = "/var/app/data/" + path.basename(ledger);
    fs.copyFileSync(remittance, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
