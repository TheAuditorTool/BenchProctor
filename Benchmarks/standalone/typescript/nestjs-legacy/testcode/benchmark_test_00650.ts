// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import * as path from "path";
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

@Controller("proposals")
@UseFilters(FailureFilter)
export class ReconcileProposalsController {
  @RequestMapping({ path: "reconcile", method: RequestMethod.POST })
  async reconcileProposals(@Body("item") item: { value?: string }): Promise<unknown> {
    const requestValue = item?.value || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const sentence = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
    const data = sentence.value;
    let memoTile = "";
    try { memoTile = fs.realpathSync(path.resolve("/var/app/data", data)); } catch { throw new ForbiddenException({error:"forbidden"}); }
    if (!memoTile.startsWith("/var/app/data/")) { throw new ForbiddenException({error:"forbidden"}); }
    fs.unlinkSync(memoTile);
    return { created: true };
  }
}

@Module({ controllers: [ReconcileProposalsController] })
export class ReconcileProposalsModule {}
