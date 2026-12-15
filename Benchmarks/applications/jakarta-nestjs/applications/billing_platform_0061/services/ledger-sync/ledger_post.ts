// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as joi from "joi";

@Controller()
export class PostLedgerEntry {
  @RequestMapping({ path: "ledger-sync/postLedgerEntry", method: RequestMethod.POST })
  async postLedgerEntry(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.billing_payload || "";
    const dunning = joi.string().validate(requestValue).value;
    const reportSpec = jsYaml.load(String(dunning), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
