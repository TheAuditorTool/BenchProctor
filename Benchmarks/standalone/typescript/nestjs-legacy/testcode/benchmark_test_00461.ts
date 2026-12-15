// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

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
export class CancelTasksController {
  @RequestMapping({ path: "tasks/cancel", method: RequestMethod.POST })
  async cancelTasks(@Headers("accept") accept: string, @Req() req: Request): Promise<unknown> {
    const requestValue = accept || "";
    const userInput = joi.string().validate(requestValue).value;
    const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
    const data = payload.value;
    const ownedRecords: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const position = String(data).trim();
    if (!/^[0-9]+$/.test(position) || Number(position) >= ownedRecords.length) { throw new ForbiddenException({error:"forbidden"}); }
    const processed = String(ownedRecords[Number(position)]);
    const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(processed)])).rows[0];
    return { document: doc || null };
  }
}
