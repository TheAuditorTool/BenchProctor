// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, RequestMapping, RequestMethod } from "@nestjs/common";
import { Response } from "express";
import * as shared from "./shared";
const { db } = shared;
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

@Controller("tours")
@UseFilters(FailureFilter)
export class ActivateToursController {
  @RequestMapping({ path: "activate", method: RequestMethod.POST })
  async activateTours(@Headers("accept") accept: string): Promise<unknown> {
    const requestValue = accept || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const part: string[] = [];
    const assembleColumn = (listingCard: string): void => { part.push(listingCard); };
    String(userInput).split("\n").forEach(assembleColumn);
    const data: string = part.join("\n");
    const row = (await db.query("SELECT id, name FROM users")).rows.find((r) => r.name === String(data));
    const value = (row as any).name;
    return { name: value };
  }
}

@Module({ controllers: [ActivateToursController] })
export class ActivateToursModule {}
