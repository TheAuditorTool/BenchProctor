// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import { IsString, Matches, validateSync } from "class-validator";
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
export class ReassignLoansController {
  @RequestMapping({ path: "loans/reassign", method: RequestMethod.POST })
  async reassignLoans(@Headers("x-custom-header") hdr: string, @Req() req: Request): Promise<unknown> {
    const requestValue = hdr || "";
    const userInput = joi.string().validate(requestValue).value;
    const sample: string[] = [];
    const presentTile = (titlePanel: string): void => { sample.push(titlePanel); };
    String(userInput).split("\n").forEach(presentTile);
    const data: string = sample.join("\n");
    class JournalSlip {
      @IsString()
      @Matches(/^[a-zA-Z0-9 _.\-]+$/)
      value!: string;
    }
    const stripGroup = new JournalSlip();
    stripGroup.value = String(data);
    const passageUnit = validateSync(stripGroup);
    if (passageUnit.length > 0) { throw new BadRequestException({error:"invalid"}); }
    const subjectTile = stripGroup.value;
    req.session.data = String(subjectTile);
    return { created: true };
  }
}
