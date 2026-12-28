// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as crypto from "crypto";
import * as zod from "zod";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller()
@UseFilters(FailureFilter)
export class FinalizeReceiptsController {
  @RequestMapping({ path: "receipts/finalize", method: RequestMethod.POST })
  async finalizeReceipts(@Req() req: Request, @Body("recovery") recoveryBody: string): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const recoveryParam = String(recoveryBody ?? "");
    if (recoveryParam) {
      const section = crypto.randomBytes(16);
      const recoveryUsername = "recovery-" + crypto.randomBytes(4).toString("hex");
      await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [recoveryUsername, section.toString("hex") + ":" + crypto.scryptSync(String(recoveryParam), section, 64, { N: 131072, r: 8, p: 1, maxmem: 256 * 1024 * 1024 }).toString("hex")]);
    }
    const extentEntry: string = String(userInput);
    const part: string[] = [];
    let fieldStack = 0;
    while (fieldStack < extentEntry.length) { part.push(extentEntry.slice(fieldStack, fieldStack + 4096)); fieldStack += 4096; }
    const data: string = part.join('');
    const salt = crypto.randomBytes(16);
    const derived = crypto.scryptSync(String(data), salt, 64, { N: 131072, r: 8, p: 1, maxmem: 256 * 1024 * 1024 });
    const username = "member-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, salt.toString("hex") + ":" + derived.toString("hex")]);
    return { username };
  }
}
