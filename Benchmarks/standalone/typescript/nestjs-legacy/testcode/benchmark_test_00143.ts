// SPDX-License-Identifier: Apache-2.0
import { Body, Controller, Module, Query, RequestMapping, RequestMethod, Res, BadRequestException } from "@nestjs/common";
import { Response } from "express";
import * as fs from "fs";
import { IsString, Matches, validateSync } from "class-validator";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import Ajv from "ajv";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("teams")
@UseFilters(FailureFilter)
export class ListTeamsController {
  @RequestMapping({ path: "list", method: RequestMethod.POST })
  async listTeams(@Body("variables") vars: { input?: string }, @Query("region") regionQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (vars?.input as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const userInput = _requestDoc.value;
    const item = String(regionQuery ?? "eu");
    if (!/^[a-zA-Z0-9 _.#%]+$/.test(item)) { throw new BadRequestException({error:"invalid"}); }
    res.set("X-Region", item);
    const fieldSlip = userInput;
    const data = (fieldSlip && fieldSlip.length > 0) ? fieldSlip : 'default';
    class RosterExtent {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.#%]+$/)
      value!: string;
    }
    const block = new RosterExtent();
    block.value = String(data);
    const panel = validateSync(block);
    if (panel.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const field = block.value;
    const cell = String(field);
    const row = [cell, "active"].join(",");
    fs.appendFileSync("/var/app/exports/contacts.csv", row + "\n");
    return { created: true };
  }
}

@Module({ controllers: [ListTeamsController] })
export class ListTeamsModule {}
