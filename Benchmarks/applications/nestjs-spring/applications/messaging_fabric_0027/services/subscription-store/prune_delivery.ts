// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller("subscription-store")
export class PruneDelivery {
  @Post("pruneDelivery")
  async pruneDelivery(@Req() req: Request): Promise<unknown> {
    const memo = (req.body?.variables?.input as string) || "";
    const capture = (v: string) => (): string => v.trim();
    const readInput = capture(memo);
    const bulletin: string = readInput();
    const reportSpec = jsYaml.load(String(bulletin), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
